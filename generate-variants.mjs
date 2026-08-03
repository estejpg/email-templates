import { readFile, writeFile } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import path from "node:path";

const templateDirectory = path.dirname(fileURLToPath(import.meta.url));
const baseHtmlPath = path.join(templateDirectory, "branded-outreach.html");
const baseHtml = await readFile(baseHtmlPath, "utf8");

const generalVariant = {
  slug: "branded-outreach",
  subject: "Quick photo idea for [Business Name]",
  preview: "A quick photography idea for [Business Name].",
  kicker: "A quick idea for [Business Name]",
  headline: "Your business already has a story worth seeing.",
  firstParagraph:
    "I came across [Business Name] and really liked\n" +
    '                <strong style="color: #111111; font-weight: 600">[specific observation]</strong>.\n' +
    "                I help businesses build clean, consistent photography for social, web, events, and\n" +
    "                everyday marketing—without turning every update into a major production.",
  secondParagraph:
    "For [Business Name], I’d start with\n" +
    '                <strong style="color: #111111; font-weight: 600">[specific photo idea]</strong>.\n' +
    "                The result would be a useful set of images you can put to work immediately.",
  ctaUrl: "https://cal.com/estejpg/free-photo-strategy-call",
  ctaLabel: "Book a 15-minute call",
  textBody: `Hi [First Name],

I came across [Business Name] and really liked [specific observation].

I help businesses build clean, consistent photography for social, web, events, and everyday marketing—without turning every update into a major production.

For [Business Name], I’d start with [specific photo idea]. The result would be a useful set of images you can put to work immediately.

Would you be open to a quick 15-minute call?

https://cal.com/estejpg/free-photo-strategy-call`,
};

const variants = [
  {
    slug: "restaurant-cafe",
    subject: "Fresh photo idea for [Business Name]",
    preview: "A menu, atmosphere, and social-content idea for [Business Name].",
    kicker: "A menu & atmosphere idea for [Business Name]",
    headline: "Let people taste the experience before they arrive.",
    firstParagraph:
      "I came across [Business Name] and really liked\n" +
      '                <strong style="color: #111111; font-weight: 600">[specific observation]</strong>.\n' +
      "                Restaurants and cafes always have something worth sharing; the opportunity is\n" +
      "                turning the menu, atmosphere, and service into a consistent visual story.",
    secondParagraph:
      "For [Business Name], I’d start with\n" +
      '                <strong style="color: #111111; font-weight: 600">[specific dish, drink, or atmosphere idea]</strong>.\n' +
      "                One focused session could create menu details, space shots, and social-ready images\n" +
      "                that stay useful across seasonal promotions.",
    chips: ["Menu & product", "Space & service", "Monthly content"],
    textBody: `Hi [First Name],

I came across [Business Name] and really liked [specific observation].

Restaurants and cafes always have something worth sharing; the opportunity is turning the menu, atmosphere, and service into a consistent visual story.

For [Business Name], I’d start with [specific dish, drink, or atmosphere idea]. One focused session could create menu details, space shots, and social-ready images that stay useful across seasonal promotions.

Would you be open to a quick 15-minute call?

https://cal.com/estejpg/free-photo-strategy-call`,
  },
  {
    slug: "salon-gym-retail",
    subject: "Fresh content idea for [Business Name]",
    preview: "A polished brand-content idea for [Business Name].",
    kicker: "A brand-content idea for [Business Name]",
    headline: "Make the online experience feel as polished as the real one.",
    firstParagraph:
      "I came across [Business Name] and really liked\n" +
      '                <strong style="color: #111111; font-weight: 600">[specific observation]</strong>.\n' +
      "                For service and retail businesses, the strongest content makes the space, team,\n" +
      "                products, and customer experience feel tangible before someone walks in.",
    secondParagraph:
      "For [Business Name], I’d start with\n" +
      '                <strong style="color: #111111; font-weight: 600">[specific service, product, or team idea]</strong>.\n' +
      "                That would give you a flexible set of images for social posts, launches, promotions,\n" +
      "                and the everyday moments that build trust.",
    chips: ["Service & process", "Space & team", "Monthly content"],
    textBody: `Hi [First Name],

I came across [Business Name] and really liked [specific observation].

For service and retail businesses, the strongest content makes the space, team, products, and customer experience feel tangible before someone walks in.

For [Business Name], I’d start with [specific service, product, or team idea]. That would give you a flexible set of images for social posts, launches, promotions, and the everyday moments that build trust.

Would you be open to a quick 15-minute call?

https://cal.com/estejpg/free-photo-strategy-call`,
  },
  {
    slug: "real-estate-property",
    subject: "Updated property photos for [Business Name]",
    preview: "A clear, modern property-photography idea for [Business Name].",
    kicker: "A property-photography idea for [Business Name]",
    headline: "Show the space with the clarity it deserves.",
    firstParagraph:
      "I came across [Business Name] and really liked\n" +
      '                <strong style="color: #111111; font-weight: 600">[specific property or portfolio observation]</strong>.\n' +
      "                Strong property photography should do more than document a space—it should make the\n" +
      "                layout, light, materials, and surrounding experience immediately legible.",
    secondParagraph:
      "For [Business Name], I’d start with\n" +
      '                <strong style="color: #111111; font-weight: 600">[specific interior, exterior, or amenity idea]</strong>.\n' +
      "                The result would be a polished image set for listings, leasing materials, websites,\n" +
      "                Google profiles, and ongoing marketing.",
    chips: ["Interiors", "Exterior & detail", "Leasing & web"],
    textBody: `Hi [First Name],

I came across [Business Name] and really liked [specific property or portfolio observation].

Strong property photography should do more than document a space—it should make the layout, light, materials, and surrounding experience immediately legible.

For [Business Name], I’d start with [specific interior, exterior, or amenity idea]. The result would be a polished image set for listings, leasing materials, websites, Google profiles, and ongoing marketing.

Would you be open to a quick 15-minute call?

https://cal.com/estejpg/free-photo-strategy-call`,
  },
  {
    slug: "event-venue",
    subject: "Photography for [Business Name]’s upcoming events",
    preview: "An event and venue photography idea for [Business Name].",
    kicker: "An event-coverage idea for [Business Name]",
    headline: "Turn one event into months of useful visual proof.",
    firstParagraph:
      "I came across [Business Name] and really liked\n" +
      '                <strong style="color: #111111; font-weight: 600">[specific event or venue observation]</strong>.\n' +
      "                Thoughtful event coverage captures more than the room: it shows the guest experience,\n" +
      "                the energy, the details, and the moments future clients want to imagine themselves in.",
    secondParagraph:
      "For [Business Name], I’d start with\n" +
      '                <strong style="color: #111111; font-weight: 600">[specific upcoming event or coverage idea]</strong>.\n' +
      "                The finished set could support recaps, future event promotion, venue marketing,\n" +
      "                partner coverage, and recurring social content.",
    chips: ["Venue & setup", "Guest experience", "Recurring coverage"],
    ctaUrl: "https://cal.com/estejpg/event-coverage-venue-inquiry",
    ctaLabel: "Plan event coverage",
    textBody: `Hi [First Name],

I came across [Business Name] and really liked [specific event or venue observation].

Thoughtful event coverage captures more than the room: it shows the guest experience, the energy, the details, and the moments future clients want to imagine themselves in.

For [Business Name], I’d start with [specific upcoming event or coverage idea]. The finished set could support recaps, future event promotion, venue marketing, partner coverage, and recurring social content.

Would you be open to a quick event-coverage call?

https://cal.com/estejpg/event-coverage-venue-inquiry`,
  },
];
const allVariants = [generalVariant, ...variants];

function replaceOnce(source, search, replacement, label) {
  if (!source.includes(search)) {
    throw new Error(`Could not find ${label}`);
  }

  return source.replace(search, replacement);
}

function replaceChip(source, currentLabel, nextLabel) {
  const pattern = new RegExp(`(>\\s*)${currentLabel}(\\s*</span>)`);
  if (!pattern.test(source)) {
    throw new Error(`Could not find service chip: ${currentLabel}`);
  }

  return source.replace(pattern, `$1${nextLabel}$2`);
}

function buildHtml(variant) {
  let html = baseHtml;
  html = replaceOnce(
    html,
    "<title>estejpg — Branded outreach</title>",
    `<title>estejpg — ${variant.slug}</title>`,
    "document title",
  );
  html = replaceOnce(
    html,
    "A quick photography idea for [Business Name].",
    variant.preview,
    "preview copy",
  );
  html = replaceOnce(
    html,
    "A quick idea for [Business Name]",
    variant.kicker,
    "message kicker",
  );
  html = replaceOnce(
    html,
    "Your business already has a story worth seeing.",
    variant.headline,
    "headline",
  );
  html = replaceOnce(
    html,
    "I came across [Business Name] and really liked\n" +
      '                <strong style="color: #111111; font-weight: 600">[specific observation]</strong>.\n' +
      "                I help businesses build clean, consistent photography for social, web, events, and\n" +
      "                everyday marketing—without turning every update into a major production.",
    variant.firstParagraph,
    "opening paragraph",
  );
  html = replaceOnce(
    html,
    "For [Business Name], I’d start with\n" +
      '                <strong style="color: #111111; font-weight: 600">[specific photo idea]</strong>.\n' +
      "                The result would be a useful set of images you can put to work immediately.",
    variant.secondParagraph,
    "recommendation paragraph",
  );

  for (const [currentLabel, nextLabel] of [
    ["Brand", variant.chips[0]],
    ["Events", variant.chips[1]],
    ["Monthly content", variant.chips[2]],
  ]) {
    html = replaceChip(html, currentLabel, nextLabel);
  }

  if (variant.ctaUrl) {
    html = replaceOnce(
      html,
      "https://cal.com/estejpg/free-photo-strategy-call",
      variant.ctaUrl,
      "CTA URL",
    );
  }

  if (variant.ctaLabel) {
    html = replaceOnce(
      html,
      "Book a 15-minute call&nbsp;&nbsp;↗",
      `${variant.ctaLabel}&nbsp;&nbsp;↗`,
      "CTA label",
    );
  }

  return html;
}

function buildText(variant) {
  return `SUBJECT
${variant.subject}

PREVIEW
${variant.preview}

BODY
${variant.textBody}

Prefer email? Just reply with what you have coming up. I’ll send back a few focused ideas.

Best,
Esteban Bonilla
Photographer · estejpg
hi@estejpg.com
https://www.estejpg.com/#services
https://www.instagram.com/estejpg/
`;
}

function buildSimpleHtml(variant) {
  const ctaUrl = variant.ctaUrl ?? generalVariant.ctaUrl;
  const ctaLabel = variant.ctaLabel ?? generalVariant.ctaLabel;

  return `<!doctype html>
<html lang="en" xmlns="http://www.w3.org/1999/xhtml">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <meta name="x-apple-disable-message-reformatting" />
    <meta name="format-detection" content="telephone=no,address=no,email=no,date=no,url=no" />
    <title>estejpg — ${variant.slug} simple</title>
  </head>
  <body style="margin: 0; padding: 0; background: #f4f4f4; color: #111111">
    <div
      style="
        display: none;
        max-height: 0;
        overflow: hidden;
        opacity: 0;
        color: transparent;
        line-height: 1px;
        font-size: 1px;
      "
    >
      ${variant.preview}
    </div>

    <table
      role="presentation"
      width="100%"
      cellspacing="0"
      cellpadding="0"
      border="0"
      style="width: 100%; border-collapse: collapse; background: #f4f4f4"
    >
      <tr>
        <td align="center" style="padding: 24px 12px">
          <table
            role="presentation"
            width="600"
            cellspacing="0"
            cellpadding="0"
            border="0"
            style="
              width: 100%;
              max-width: 600px;
              border: 1px solid #e8e8e8;
              border-collapse: collapse;
              border-radius: 12px;
              background: #ffffff;
            "
          >
            <tr>
              <td
                style="
                  padding: 28px 34px 22px;
                  border-bottom: 1px solid #ededed;
                  font-family: Inter, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
                "
              >
                <table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0">
                  <tr>
                    <td
                      style="
                        color: #111111;
                        font-size: 15px;
                        font-weight: 700;
                        letter-spacing: -0.02em;
                      "
                    >
                      ESTEJPG
                    </td>
                    <td
                      align="right"
                      style="
                        color: #777777;
                        font-size: 10px;
                        font-weight: 600;
                        letter-spacing: 0.09em;
                        text-transform: uppercase;
                      "
                    >
                      Photography · Los Angeles
                    </td>
                  </tr>
                </table>
              </td>
            </tr>

            <tr>
              <td
                style="
                  padding: 42px 34px 0;
                  color: #777777;
                  font-family: Inter, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
                  font-size: 10px;
                  font-weight: 600;
                  letter-spacing: 0.1em;
                  line-height: 15px;
                  text-transform: uppercase;
                "
              >
                ${variant.kicker}
              </td>
            </tr>

            <tr>
              <td
                style="
                  padding: 12px 34px 0;
                  color: #111111;
                  font-family: Newsreader, Georgia, 'Times New Roman', serif;
                  font-size: 30px;
                  font-weight: 400;
                  letter-spacing: -0.03em;
                  line-height: 35px;
                "
              >
                ${variant.headline}
              </td>
            </tr>

            <tr>
              <td
                style="
                  padding: 28px 34px 0;
                  color: #111111;
                  font-family: Inter, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
                  font-size: 15px;
                  line-height: 24px;
                "
              >
                Hi [First Name],
              </td>
            </tr>

            <tr>
              <td
                style="
                  padding: 14px 34px 0;
                  color: #333333;
                  font-family: Inter, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
                  font-size: 15px;
                  line-height: 24px;
                "
              >
                ${variant.firstParagraph}
              </td>
            </tr>

            <tr>
              <td
                style="
                  padding: 14px 34px 0;
                  color: #333333;
                  font-family: Inter, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
                  font-size: 15px;
                  line-height: 24px;
                "
              >
                ${variant.secondParagraph}
              </td>
            </tr>

            <tr>
              <td
                style="
                  padding: 24px 34px 0;
                  color: #333333;
                  font-family: Inter, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
                  font-size: 15px;
                  line-height: 24px;
                "
              >
                Would you be open to a quick conversation?
              </td>
            </tr>

            <tr>
              <td
                style="
                  padding: 12px 34px 0;
                  font-family: Inter, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
                  font-size: 13px;
                  font-weight: 600;
                  line-height: 20px;
                "
              >
                <a
                  href="${ctaUrl}"
                  target="_blank"
                  style="
                    color: #111111;
                    text-decoration: underline;
                    text-decoration-color: #a8a8a8;
                  "
                >
                  ${ctaLabel} ↗
                </a>
              </td>
            </tr>

            <tr>
              <td
                style="
                  padding: 36px 34px 34px;
                  font-family: Inter, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
                "
              >
                <table
                  role="presentation"
                  width="100%"
                  cellspacing="0"
                  cellpadding="0"
                  border="0"
                  style="border-top: 1px solid #ededed"
                >
                  <tr>
                    <td width="42" valign="middle" style="padding-top: 22px">
                      <div style="position: relative; width: 34px; height: 34px">
                        <img
                          src="https://www.estejpg.com/assets/framer/profile.jpg"
                          width="34"
                          height="34"
                          alt="Esteban Bonilla"
                          style="
                            display: block;
                            width: 34px;
                            height: 34px;
                            border: 1px solid #ededed;
                            border-radius: 8px;
                            object-fit: cover;
                          "
                        />
                        <span
                          title="Available for work"
                          style="
                            position: absolute;
                            right: -3px;
                            bottom: -3px;
                            width: 8px;
                            height: 8px;
                            border: 2px solid #ffffff;
                            border-radius: 999px;
                            background: #20c768;
                          "
                        ></span>
                      </div>
                    </td>
                    <td valign="middle" style="padding: 22px 0 0 4px">
                      <div
                        style="
                          color: #111111;
                          font-size: 12px;
                          font-weight: 600;
                          line-height: 17px;
                        "
                      >
                        Esteban Bonilla
                      </div>
                      <div style="color: #777777; font-size: 11px; line-height: 17px">
                        Photographer · estejpg ·
                        <a
                          href="https://www.estejpg.com/#services"
                          target="_blank"
                          style="color: #777777; text-decoration: underline"
                        >
                          services
                        </a>
                      </div>
                    </td>
                  </tr>
                </table>
              </td>
            </tr>
          </table>

          <table
            role="presentation"
            width="600"
            cellspacing="0"
            cellpadding="0"
            border="0"
            style="width: 100%; max-width: 600px; border-collapse: collapse"
          >
            <tr>
              <td
                align="center"
                style="
                  padding: 16px 20px 0;
                  color: #777777;
                  font-family: Inter, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
                  font-size: 10px;
                  line-height: 16px;
                "
              >
                <a href="mailto:hi@estejpg.com" style="color: #666666; text-decoration: none">
                  hi@estejpg.com
                </a>
                &nbsp;·&nbsp;
                <a
                  href="https://www.instagram.com/estejpg/"
                  target="_blank"
                  style="color: #666666; text-decoration: none"
                >
                  @estejpg
                </a>
              </td>
            </tr>
          </table>
        </td>
      </tr>
    </table>
  </body>
</html>
`;
}

for (const variant of variants) {
  await writeFile(path.join(templateDirectory, `${variant.slug}.html`), buildHtml(variant));
}

for (const variant of allVariants) {
  await Promise.all([
    writeFile(path.join(templateDirectory, `${variant.slug}.txt`), buildText(variant)),
    writeFile(path.join(templateDirectory, `${variant.slug}-simple.html`), buildSimpleHtml(variant)),
  ]);
}

console.log(
  `Generated ${variants.length} tailored designed templates, ${allVariants.length} simple templates, and ${allVariants.length} text fallbacks.`,
);
