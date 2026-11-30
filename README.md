# JoJ - The Job Board of Job Boards

Most people search for jobs on the same generic sites (Indeed, LinkedIn). JoJ helps UK job seekers find **niche job boards** that match their field, such as Tech, Healthcare, Hospitality and Creative, so they can spread their search across the boards where the right jobs are posted.

JoJ lists job boards, not individual jobs. Each listing links out to the board itself.

## Project structure

```
index.html         The web page
css/style.css      Styles
js/app.js          Loads and displays the boards
data/boards.json   The list of job boards
```

## Running locally

The page loads `data/boards.json` with `fetch()`, so it needs a local server (opening `index.html` directly won't work). For example:

- VS Code: the **Live Server** extension, or
- `npx serve`

## Docs

- [Project brief](project-brief.md)
- [Build plan](project-build.md)
