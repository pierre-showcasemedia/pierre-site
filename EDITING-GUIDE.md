# Editing your website

This is where every piece of your website lives, and how to change it yourself
on GitHub. Every change you save goes to your preview within a couple of
minutes (and to your live site once showcasemedia.pro points here).

## How to change text

1. On GitHub, open the **pierre-site** repository and click the file from the
   table below.
2. Click the pencil icon (Edit this file), change only the words between the
   quote marks, and leave the punctuation around them as it is.
3. Click **Commit changes**. If the preview doesn't update within a few
   minutes, undo your last change the same way and email us.

Tip: press `t` on the repository's main page to search for a file by name, and
use your browser's Find (Ctrl or Cmd + F) inside a file to find the words you
want to change.

## Where the text lives

| On the website | File | What to look for |
| --- | --- | --- |
| Business name, phone, email, address, hours, travel fee, social links | `src/config/site.ts` | the `site` block at the top |
| Services: names, descriptions, photos, order | `src/config/site.ts` | `services` |
| The line under the services list (editing, turnaround, floor plan note) | `src/config/site.ts` | `serviceExtras` |
| How it works (Book, Confirm, Shoot, Gallery) | `src/config/site.ts` | `howItWorks` |
| Testimonials | `src/config/site.ts` | `testimonials` |
| FAQ page questions and answers | `src/config/site.ts` | `faqs` (most answers reuse the wording above, so they update with it) |
| Credentials list on the About page | `src/config/site.ts` | `gear` |
| 3D tour links | `src/config/site.ts` | `tours` |
| Brokerage logos and their names | `src/config/site.ts` | `brokerageLogos` |
| Homepage: the four tiles under the film | `src/app/(site)/page.tsx` | `const included` near the top |
| Homepage: "Your listing partner in Southern Wisconsin" and the paragraphs under it | `src/app/(site)/page.tsx` | section `3. Statement` |
| Homepage: "Everything a property needs" | `src/app/(site)/page.tsx` | section `5. Services` |
| Homepage: your quote | `src/app/(site)/page.tsx` | section `6. Pierre's line` |
| Homepage: About teaser ("Thirty years of experience...") | `src/app/(site)/page.tsx` | section `7. About teaser` |
| About page | `src/app/(site)/about/page.tsx` | |
| Contact page | `src/app/(site)/contact/page.tsx` | |
| Pricing page headings and notes (the prices themselves are below) | `src/app/(site)/pricing/page.tsx` | |
| A single service page's layout and headings | `src/app/(site)/services/[slug]/page.tsx` | |
| Portfolio collection names and descriptions | `src/data/projects.json` | `name`, `headline`, `description` |
| Footer ("Elevate your brand and showcase your listing.") | `src/components/Footer.tsx` | |
| "Tell us about your property" band near the bottom of pages | `src/components/CtaBand.tsx` | |
| Menu items | `src/config/site.ts` | `nav` |

**Prices** are in `src/lib/pricing.ts`, and the same file is copied in your
studio, so the booking form, the pricing page and your invoices always agree.
Please email us for a price change and we'll update both together.

## How to change a photo

The simplest way, keeping the same spot on the page:

1. Name your new photo exactly like the one it replaces (for example
   `service-portraits.jpg`). Make it a JPG about 2000 pixels on the long side.
2. On GitHub, open the folder that holds it (see below), click **Add file**,
   then **Upload files**, drag your photo in, and click **Commit changes**.
   GitHub replaces the old file with yours.

| Photos | Folder |
| --- | --- |
| Service photos (homepage tiles and the top of each service page) | `public/images/site/` (`service-....jpg`) |
| Homepage portfolio photos | `public/images/site/` (`home-portfolio-1.jpg` to `-3.jpg`) |
| Portfolio collections | `public/images/projects/<collection>/` |
| Business portraits | `public/images/portraits/` |
| Floor plan examples | `public/images/floor-plans/` |
| Virtual staging before and after | `public/images/staging/` (`...-before.jpg` and `...-after.jpg`, same size) |
| Brokerage logos | `public/images/brokerages/` |

Adding a **new** photo, or removing one, also needs a line added or removed
in `src/config/site.ts` (or `src/data/projects.json` for the portfolio). Email
us the photos for those and we'll add them.

## Videos

Videos are best on your YouTube channel: upload them there (Unlisted is fine)
and send us the links, and we'll show them on the site. Large video files
don't belong in the website itself; they would slow it down.

## If something goes wrong

Every change is saved in the file's History on GitHub, so nothing is ever
lost. Email us with what you changed and we'll put it right.
