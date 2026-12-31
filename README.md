# chthc.org

The website of CanHelp Through Healthcare. It is a static site built with [Astro](https://astro.build) and hosted on GitHub Pages.

Preview: https://emilepatry.github.io/chthc.org/

## Change something

Every push to `main` republishes the site.

| To change | Edit |
| --- | --- |
| News and recent missions | Add a file in `src/news` (see below) |
| Words on a page | `src/pages/<page>.astro` |
| Menu, footer, "Everything counts" block | `src/components/Nav.astro`, `Footer.astro`, `SupportCta.astro` |
| Colours, spacing, fonts | `src/styles/global.css` |
| Tape, hearts, stamps, photo prints, letters, flowers, hummingbird | `src/styles/scrapbook.css` |
| Gallery photos | Add or remove files in `src/assets/gallery` |
| Home page mission photos | Add or remove files in `src/assets/mission-photos` |
| Testimonials | Add a file in `src/letters` (see below) |
| Sponsor logos | `src/components/Sponsors.astro`, with the logo in `src/assets/sponsors` |
| Sponsor thank-you photos | Add or remove files in `src/assets/thanks` |

Photos appear in filename order. Large originals are fine: the build makes smaller versions for the web.

When you add a gallery or mission photo, also add a line to `src/photo-descriptions.txt` saying what it shows, such as `gallery/431: Volunteers outside the clinic`. Screen readers read it aloud to people who can't see the photo. If you skip it, the photo still works.

Small text edits can be made on github.com: open the file, press the pencil, and commit.

## Add a news item

Each item on the home page is one file in `src/news`. The highest number shows first.

1. On github.com, open `src/news`, press "Add file" > "Create new file", and name it with the next number, such as `005-peru.md`.
2. Paste this and change the words. Only `title` is required, so delete any line you don't need.

```md
---
title: Peru 🇵🇪
date: March 2027
photo: ./photos/peru.jpg
photoDescription: Volunteers outside the clinic
link: https://example.com/article
---

A few sentences about the trip.
```

3. For a photo, first upload it to `src/news/photos`. A file for a photo that isn't there stops the site from publishing, and the old version stays up.

An item with a `link` shows under "In the news" with a "Read the article" button. The rest show under "Recent missions". The stamp is added for you.

## Add a testimonial

Each one on the Blog page is a file in `src/letters`, shown lowest number first. It opens on the page as a letter. Create the next number, such as `007-ana-lopez.md`:

```md
---
title: Volunteer reflection
name: Ana Lopez
summary: One line that sums it up
---

The testimonial, with a blank line between paragraphs.
```

Only `title` and `name` are required. `000-louann-visconti.md` is the letter in the envelope on the home page.

A sponsor's logo and thank-you photo are linked by name: `001-tooth-fairy.jpg` goes with the logo marked `photo: 'tooth-fairy'`.

## Run it on your computer

Needs Node 22.23.4 or newer.

```sh
npm install
npm run dev
```

## Contact form

Messages go through [Web3Forms](https://web3forms.com), which forwards them to an inbox.

1. Create an access key on web3forms.com with the inbox that should receive messages.
2. In this repository, open Settings > Secrets and variables > Actions > Variables and add `PUBLIC_WEB3FORMS_KEY` with that key.
3. Run the "Publish site" workflow again from the Actions tab.

The key is visible in the page source. That is how Web3Forms works, and it can only send messages to your inbox. Until it is set, the form says that it isn't connected.

## Move chthc.org here

Until these steps are done, chthc.org stays on Framer and this site is a preview hidden from search engines.

1. In the same Variables screen, add `PRODUCTION` with the value `true`, then run "Publish site". The github.io address will look broken from this point until step 3 is done.
2. In Settings > Pages, set the custom domain to `chthc.org`.
3. At the domain's DNS provider, replace the Framer records with the ones in [GitHub's guide](https://docs.github.com/en/pages/configuring-a-custom-domain-for-your-github-pages-site/managing-a-custom-domain-for-your-github-pages-site). Leave email (MX and TXT) records alone.
4. Once GitHub has issued the certificate, turn on "Enforce HTTPS" in Settings > Pages.
5. Check the site and send a test message, then cancel Framer.
