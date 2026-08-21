# Adding & Editing Content

This guide is for adding and editing content on the Lynhaven website. Every
step happens in your web browser at github.com — you don't need to install
anything or use the command line.

If you get stuck, see the [Troubleshooting](#troubleshooting) section at the
end, or reach out to the project team.

## Part A: How Editing Works on GitHub (read this once)

### Opening a file
When you first open the repository, you will likely be on the `main` branch.
This is the branch with the live site. If you have edited the site before, change to the `yourname-edits` branch.
If you have not edited the site yet, stay on the main branch, but be sure to make a new branch before proposing your changed (see section below).

Navigate to the file you want to change in the repository's file list (the
sections below tell you exactly which file/folder to look in). Click the
file name to open it. Below is a description of the project's structure if you are unsure where to go.

#### Project Structure
These are the relevant folders for editing content. A full description of the project strutcure can be found in README.md. 
```
content/exhibits/          Individual exhibit files
content/neighbor-corner/          Neighbor-corner files (for public-submitted content)
content/oral-histories/          Individual oral histories and its home page
content/about.md          About the project
content/_index.md          Home page
static/images/    Exhibit images and site logos
static/neighbor-corner/  Uploaded community photos and documents
archetypes/       Scaffolding templates- copy and page for a new page
```

### Editing an existing file

1. Click the pencil (✏️) icon in the top-right of the file view.
2. Make your changes.
3. Click the "Preview" tab to check your work.
4. Scroll to the bottom. Write a short, plain-English summary of what you
   changed in the "Commit changes" box (e.g. "Add Sarah's oral history" or "wrote World War II exhibit").
5. If this is your first commit, choose **"Create a new branch for this commit and start a pull request"**.
  Name the branch your first initial and last name-edits (for example, sscott-edits).
  If this is not your first commit, select the option **"Commit directly to the {yourname-edits} branch"**. 
   then click **"Propose changes."** This lets someone on the
   team look over your change before it goes live — recommended for every
   edit.
6. On the next screen, click **"Create pull request."**
  Choose someone to review and merge it by clicking the gear/settings icon under **Reviewers**, and select either qtrinh2, sscott710, or hepplerj. 

### Adding a brand-new page

1. Go to the folder the new page belongs in (e.g. `content/oral-histories/`).
2. Click **"Add file" → "Create new file"**.
3. In the file name box, type the file's full name, e.g. `maria-chen.md`.
   Use lowercase letters, numbers, and hyphens only — no spaces.
4. Paste in the starter template shown in the relevant section below and
   fill it in.
5. Scroll down and commit the same way as above (new branch + pull request).

### Uploading an image or document

1. Go to the correct folder (e.g. `static/images/oral-histories/`).
2. Click **"Add file" → "Upload files"**, then drag your file in (or click
   to browse for it).
3. **If the folder doesn't exist yet:** in the file path box at the top of
   the upload screen, type the folder name followed by a slash before the
   file name (e.g. `static/images/oral-histories/maria-chen.jpg`) — GitHub
   creates the folder automatically.
4. Commit the same way as above.

### Understanding "front matter"

Every page starts with a block between two `---` lines, like this:

```yaml
---
title: "Maria Chen"
photo: "maria-chen.jpg"
---
```

Think of it as a form: each line is a labeled field. A few rules:

- Don't delete the `---` lines — they mark where the form starts and ends.
- Keep text wrapped in quotes (`"like this"`), especially if it contains a
  colon.
- If you don't have a value for a field yet, leave it as empty quotes
  (`""`) rather than deleting the line.
- Everything *below* the second `---` is the actual page text, written in
  plain Markdown (blank lines between paragraphs, `##` for a heading).

### When will my change show up on the site?

Changes go live only after your pull request is reviewed and merged, and the
site is rebuilt. Check with the project team about typical turnaround time.

---

## Part B: Home Page

File: [`content/_index.md`](content/_index.md)

- **Welcome heading and paragraph:** the `title` field, and the paragraph
  text below the `---` lines.
- **The four navigation tiles** (Oral Histories, Exhibits, About, Neighbor
  Corner): the `tiles` block. Each tile has a `label` (the text shown on the
  tile) and a `thumbnail` (an image filename, or `""` to show a placeholder
  pattern instead).

```yaml
tiles:
  oralHistories:
    label: "Oral Histories"
    thumbnail: "oral-histories.jpg"
```

Upload thumbnail images to `static/images/home/`, then put the exact
filename (no path) in `thumbnail`. Aim for a roughly square or 4:3 image so
it crops nicely.

---

## Part C: Oral Histories

Folder: [`content/oral-histories/`](content/oral-histories/)

### Adding a new interview

Create a new file, e.g. `content/oral-histories/maria-chen.md` (see
"Adding a brand-new page" above), and paste in this template:

```yaml
---
title: ""
photo: ""
quote: ""
interviewLabel: ""
interviewURL: ""
date: 2026-08-21
---

Write the interview narrative here, as normal paragraphs.
```

- `title` — the person's name.
- `photo` — filename of their photo (see below). Leave `""` to show a
  placeholder.
- `quote` — a short pull-quote from the interview, shown on the interview
  card.
- `interviewLabel` — the text on the link button to the full interview
  (e.g. `"Alexandria OHC"`).
- `interviewURL` — the web address that button links to.
- `videoURL` *(optional)* — a link to video of the interview, if there is
  one.
- `date` — today's date, or the interview date, as `YYYY-MM-DD`.

### Adding the photo

Upload it to `static/images/oral-histories/` (create the folder the first
time you add a photo — see "Uploading an image or document" above), then put
its exact filename in `photo`.

### Editing an existing interview

Open the person's file in `content/oral-histories/` and edit the same
fields.

---

## Part D: Exhibits

Folder: [`content/exhibits/`](content/exhibits/)

### Adding a new exhibit

Create a new file, e.g. `content/exhibits/corner-grocery.md`, with this
front matter:

```yaml
---
title: ""
period: ""
dek: ""
date: 2026-08-21
weight: 0
thumbnail: ""
---
```

- `title` — the exhibit's title.
- `period` — the time period covered (e.g. `"1940-1950"`).
- `dek` — a one-sentence teaser shown on the exhibit card.
- `date` — today's date, as `YYYY-MM-DD`.
- `weight` — controls the order exhibits appear in on the Exhibits page.
  Lower numbers show up first.
- `thumbnail` — filename of the exhibit's cover image (see below).

### Adding the thumbnail image

Upload it to `static/images/exhibits/`, then put its exact filename in
`thumbnail`.

### Writing the exhibit body

The exhibit text goes below the front matter as normal Markdown (`##` for
section headings). A few special bits of formatting ("shortcodes") are
available:

| What you want | What to type |
|---|---|
| Full-width image | `{{< figure id="..." image="photo.jpg" alt="..." caption="..." />}}` |
| Image beside text | `{{< figure id="..." image="photo.jpg" alt="..." position="left" >}}` your paragraph text `{{< /figure >}}` (use `position="right"` to put it on the other side) |
| Zoomable image | add `enlarge="true"` to either form above |
| Pull quote | `{{< quote quote="..." attribution="..." >}}` |
| Photo gallery | `{{< gallery heading="..." >}}` then one `{{< gallery-image src="photo.jpg" alt="..." >}}` per photo, then `{{< /gallery >}}` |
| Timeline | `{{< timeline heading="..." >}}` then one `{{< event year="1948" >}}What happened.{{< /event >}}` per entry, then `{{< /timeline >}}` |
| Footnote/citation | end a sentence with `[^1]`, then anywhere on the page add `[^1]: Full citation text.` |

Always fill in `alt` with a short description of the image for visitors
using a screen reader — use `alt=""` only if the image is purely
decorative.

All images referenced in shortcodes (`image=`/`src=`) also go in
`static/images/exhibits/`, by filename.

For a full worked example combining all of these, see
[`content/exhibits/sample.md`](content/exhibits/sample.md) — it's fine to
copy sections of it directly.

---

## Part E: About Page

File: [`content/about.md`](content/about.md)

```yaml
---
title: "About"
type: about
stakeholders: >
  One paragraph of text goes here.
acknowledgements:
  - name: "Full Name"
    role: "Their Role"
  - name: "Full Name"
    role: "Their Role"
contact:
  - prompt: "For technical issues with the website, reach out to"
    email: "someone@example.org"
---

The introductory paragraph shown at the top of the page.
```

- `stakeholders` — a paragraph of text (keep the `>` and indentation as
  shown; it lets the text span multiple lines).
- `acknowledgements` — a list of people/roles. Add or remove `- name: /
  role:` pairs as needed, keeping the same indentation.
- `contact` — a list of contact prompts and email addresses, shown as
  buttons. Add or remove `- prompt: / email:` pairs the same way.
- The body text below the `---` lines is the intro paragraph.

---

## Part F: Neighbor Corner

Folder: [`content/neighbor-corner/`](content/neighbor-corner/)

### Adding a submission

Create a new file, e.g. `content/neighbor-corner/elm-street-bakery.md`, with
this template:

```yaml
---
title: ""
submitter: ""
caption: ""
file: ""
date: 2026-08-21
draft: true
---
```

- `title` — a short title for the item.
- `submitter` — the name of the person who shared it.
- `caption` — a sentence or two describing it.
- `file` — the exact filename of the uploaded photo or document (see
  below).
- `date` — today's date, as `YYYY-MM-DD`.
- `draft` — **leave this as `true` for now.** While it's `true`, the
  submission stays hidden from visitors, which gives the team a chance to
  review it first.

### Uploading the photo or document

Upload it to `static/neighbor-corner/` (photos and documents go in the same
folder). Supported image types are `.jpg`, `.jpeg`, `.png`, `.gif`, `.webp`,
and `.heic` — anything else (Word docs, PDFs, etc.) is shown as a document
link instead of a photo. Put the exact filename in `file`.

### Publishing the submission

Once it's been reviewed and is ready to go live, change `draft: true` to
`draft: false`.

### Editing the section intro or contact email

Edit [`content/neighbor-corner/_index.md`](content/neighbor-corner/_index.md)
— `title` is the section heading, `contactEmail` is the address shown on the
"Have a photo to share?" button, and the body text is the intro paragraph.

---

## Troubleshooting

**An image isn't showing up.**
Double-check the filename in the front matter matches the uploaded file
exactly, including capitalization and file extension (`.jpg` vs `.jpeg`),
and that it's in the right folder.

**A new page isn't appearing on the site.**
For Neighbor Corner submissions, check that `draft` is set to `false`, not
`true`. For any page type, make sure the file was created inside the right
subfolder of `content/`.

**A page looks broken or won't build.**
This is almost always a small mistake in the front matter — a missing
quote, a missing `---` line, or inconsistent spacing/indentation. Open
another file of the same type and compare it line-by-line against yours.
