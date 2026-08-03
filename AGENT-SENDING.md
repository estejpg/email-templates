# Sending an estejpg email

The safest workflow is **personalize → create a Gmail draft → review → send**. An agent should never send cold outreach with unresolved placeholders or without an explicit instruction to send.

## Ask an agent to prepare a draft

Give the agent this prompt:

> Create a Gmail draft to `[recipient email]` using the `[template name]` estejpg email template. Personalize it for `[first name]` at `[business name]`. Use this real observation: `[observation]`. Suggest this focused photo idea: `[idea]`. Generate both the HTML and plain-text versions with `personalize.mjs`, create the Gmail draft using the generated HTML file as the body and the generated text as the fallback, and do not send it until I approve it.

Template names:

- `branded-outreach`
- `restaurant-cafe`
- `salon-gym-retail`
- `real-estate-property`
- `event-venue`
- Add `-simple` to any name for the text-first version.

After reviewing the draft, say:

> Send the approved Gmail draft to `[recipient email]`.

## Prepare a personalized file yourself

From the repository root:

```sh
node personalize.mjs \
  --template restaurant-cafe-simple \
  --first-name "Maya" \
  --business-name "Example Cafe" \
  --observation "the warm interior and seasonal drink menu" \
  --idea "a compact set of signature-drink, counter, and guest-experience photos"
```

The generated `.html` and `.txt` files are saved in `out/`, which Git ignores so prospect information is not committed.

## Send it yourself in Gmail

1. Generate the personalized version.
2. Open the generated HTML file in a browser.
3. Select the visible email, copy it, and paste it into a new Gmail message.
4. Copy the subject from the generated text file.
5. Send yourself a test first.
6. Confirm the recipient, personalized observation, idea, Cal link, and `estejpg.com/#services` link before sending.

For repeat manual use, enable **Templates** in Gmail under **Settings → See all settings → Advanced**, paste a clean version into a draft, and save it as a Gmail template. Personalize the four fields before each send.
