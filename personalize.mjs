import { mkdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const templateDirectory = path.dirname(fileURLToPath(import.meta.url));
const options = new Map();

for (let index = 2; index < process.argv.length; index += 2) {
  const key = process.argv[index];
  const value = process.argv[index + 1];

  if (!key?.startsWith("--") || value === undefined) {
    throw new Error(`Expected --option value, received: ${key ?? "(nothing)"}`);
  }

  options.set(key.slice(2), value);
}

const requiredOptions = ["template", "first-name", "business-name", "observation", "idea"];
const missingOptions = requiredOptions.filter((name) => !options.get(name));

if (missingOptions.length > 0) {
  throw new Error(
    `Missing required options: ${missingOptions.map((name) => `--${name}`).join(", ")}`,
  );
}

const template = options.get("template");
const textTemplate = template.endsWith("-simple") ? template.slice(0, -7) : template;
const htmlPath = path.join(templateDirectory, `${template}.html`);
const textPath = path.join(templateDirectory, `${textTemplate}.txt`);
const outputDirectory = path.resolve(
  options.get("output-dir") ?? path.join(templateDirectory, "out"),
);
const values = {
  firstName: options.get("first-name"),
  businessName: options.get("business-name"),
  observation: options.get("observation"),
  idea: options.get("idea"),
};

function escapeHtml(value) {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

function personalize(source, escapeValues = false) {
  const format = (value) => (escapeValues ? escapeHtml(value) : value);
  return source
    .replaceAll("[First Name]", format(values.firstName))
    .replaceAll("[Business Name]", format(values.businessName))
    .replace(/\[specific [^\]]*observation\]/gi, format(values.observation))
    .replace(/\[specific [^\]]*idea\]/gi, format(values.idea));
}

function safeFilename(value) {
  return value
    .normalize("NFKD")
    .replace(/[^\w\s-]/g, "")
    .trim()
    .replace(/[\s_]+/g, "-")
    .toLowerCase();
}

const [htmlTemplate, textTemplateSource] = await Promise.all([
  readFile(htmlPath, "utf8"),
  readFile(textPath, "utf8"),
]);
const html = personalize(htmlTemplate, true);
const text = personalize(textTemplateSource);
const unresolved = [...new Set([...html.matchAll(/\[[^\]]+\]/g)].map((match) => match[0]))];

if (unresolved.length > 0) {
  throw new Error(`Unresolved placeholders: ${unresolved.join(", ")}`);
}

const outputStem = `${safeFilename(values.businessName)}-${template}`;
const outputHtmlPath = path.join(outputDirectory, `${outputStem}.html`);
const outputTextPath = path.join(outputDirectory, `${outputStem}.txt`);
const subject = text.match(/^SUBJECT\s*\n([^\n]+)/m)?.[1];

if (!subject) {
  throw new Error(`Could not read the subject from ${textPath}`);
}

await mkdir(outputDirectory, { recursive: true });
await Promise.all([
  writeFile(outputHtmlPath, html),
  writeFile(outputTextPath, text),
]);

console.log(`Subject: ${subject}`);
console.log(`HTML: ${outputHtmlPath}`);
console.log(`Text: ${outputTextPath}`);
