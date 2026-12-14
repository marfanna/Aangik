# Project stories

One file per project, named after its slug (e.g. `shaymoli-residence.md`).
The website turns each file into the long "story" part of the project page.

## How to write one

```
## Chapter title
![02]
First paragraph of text.

Second paragraph — leave an empty line between paragraphs.

## Next chapter
![01 03]
Two photo numbers on one line show two photos for that chapter.
```

- `## ` starts a new chapter.
- `![02]` shows photo 02 of the project (the numbers in `public/projects/<slug>/`).
- Plain lines are text. An empty line starts a new paragraph.
- Delete a file and the story section simply disappears from that project.
