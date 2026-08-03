# estejpg Gmail outreach templates

This ten-template suite translates the current estejpg site into Gmail-safe HTML. It includes five designed emails and five simplified, text-first versions:

- editorial black-and-white palette;
- Inter-style system typography with a Newsreader/Georgia headline;
- restrained borders, rounded surfaces, and compact uppercase labels;
- a designed version with one portfolio image and a text-first version without a hero image;
- one primary call to action and a personal signature with an availability light;
- table-based layout and inline styles for dependable Gmail rendering.

## Template set

| Template | Best for | Designed HTML | Text-first HTML | Plain-text fallback |
| --- | --- | --- | --- | --- |
| General outreach (original) | Any carefully selected business | `branded-outreach.html` | `branded-outreach-simple.html` | `branded-outreach.txt` |
| Restaurant & cafe | Restaurants, cafes, bars, bakeries | `restaurant-cafe.html` | `restaurant-cafe-simple.html` | `restaurant-cafe.txt` |
| Salon, gym & retail | Salons, studios, gyms, boutiques, shops | `salon-gym-retail.html` | `salon-gym-retail-simple.html` | `salon-gym-retail.txt` |
| Real estate & property | Realtors, leasing teams, commercial and retail property | `real-estate-property.html` | `real-estate-property-simple.html` | `real-estate-property.txt` |
| Event & venue | Venues, hosts, pop-ups, launches, workshops | `event-venue.html` | `event-venue-simple.html` | `event-venue.txt` |

`preview.html` provides desktop and mobile previews for all ten HTML templates.

## Personalize before sending

Replace every square-bracketed placeholder in the chosen template:

- `[First Name]`
- `[Business Name]`
- the template-specific observation
- the template-specific photo or coverage idea

Keep the observation and photo idea concrete. One sentence each is enough.

## Use in Gmail

1. Open `preview.html` and choose the template that matches the prospect.
2. Personalize it with `personalize.mjs`, or open the template’s HTML file in a browser.
3. Select the email, copy it, and paste it into a new Gmail message.
4. Use the subject from the matching `.txt` file.
5. Send yourself a test first and check both desktop and mobile Gmail.

If Gmail removes a detail while pasting, the email will still read correctly because the message, links, and hierarchy do not depend on decorative CSS.

For the exact agent-draft prompt and the Gmail Templates workflow, see `AGENT-SENDING.md`.

## Recommended sending rule

Use the designed versions for warm introductions, referrals, and carefully selected prospects. Use the text-first versions for most cold outreach; they keep the brand while reading like a personal note. Use the plain-text fallback when maximum simplicity is more important than visual presentation.

The primary button links to:

`https://cal.com/estejpg/free-photo-strategy-call`

The services link intentionally uses:

`https://www.estejpg.com/#services`

## Regenerate the generated files

The four tailored designed templates, five text-first templates, and five text fallbacks are generated from shared content so they cannot drift:

```sh
node generate-variants.mjs
```

## Personalize one email

```sh
node personalize.mjs \
  --template restaurant-cafe-simple \
  --first-name "Maya" \
  --business-name "Example Cafe" \
  --observation "the warm interior and seasonal drink menu" \
  --idea "a compact set of signature-drink, counter, and guest-experience photos"
```

Generated prospect-specific files are kept in `out/` and are not committed.
