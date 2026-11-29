# JoJ - Build Plan

Build JoJ one stage at a time. Each stage is small, ends with something you can see or test, and only depends on the stages before it. Don't start a stage until the previous one's "Done when" is true.

- **Part 1 (Stages 1–7):** the website, using a hand-written list of boards. No AI yet.
- **Part 2 (Stages 8–10):** the OpenAI discovery script that finds new boards.
- **Part 3 (Stage 11):** measuring whether it works.
- **Later:** ideas from the long-term vision, once the MVP is live.

---

## Part 1 - The website

### Stage 1: Project setup

**Goal:** a clean project folder that's on GitHub.

- Create the folder structure:
  ```
  index.html
  css/style.css
  js/app.js
  data/boards.json
  ```
- Add a `.gitignore` (ignore `node_modules/` and `.env` now, so secrets can never be committed later)
- Add a short `README.md` saying what JoJ is
- Push the repo to GitHub

**Done when:** the empty files are on GitHub.

---

### Stage 2: Your first board list (data)

**Goal:** decide what a "board" looks like, and write down a few real ones.

- Agree the fields each board has:
  ```json
  {
    "name": "Caterer.com",
    "url": "https://www.caterer.com",
    "niche": "Hospitality",
    "description": "UK jobs in hospitality, catering and hotels."
  }
  ```
- Choose a starting set of niches (e.g. Tech, Logistics, Hospitality, Healthcare, Creative)
- Write about 10 real UK niche job boards into `data/boards.json` by hand
- Check every URL works

**Done when:** `boards.json` has about 10 real boards and is valid JSON. Paste it into a JSON validator to check.

---

### Stage 3: Static page (HTML & CSS)

**Goal:** the page looks right, using fake content typed straight into the HTML.

- Header with the JoJ name and a one-line pitch
- A space for the niche filter and search box (they don't need to work yet)
- Write 2–3 board "cards" by hand in the HTML: name, niche, description, "Visit board" link
- Style it in `style.css` and make it work on mobile

**Done when:** the page looks how you want it in a browser, on desktop and phone width.

---

### Stage 4: Load boards from JSON (JavaScript)

**Goal:** the cards come from `boards.json` instead of being typed into the HTML.

- Remove the hand-written cards from `index.html`
- In `app.js`, use `fetch()` to load `data/boards.json`
- Write a `renderBoards(boards)` function that builds one card per board
- Make "Visit board" links open in a new tab (`target="_blank" rel="noopener"`)

> **Note:** `fetch()` doesn't work if you just double-click `index.html`. Run a local server instead, e.g. the VS Code **Live Server** extension or `npx serve`.

**Done when:** all 10 boards from the JSON show on the page, and adding a board to the JSON makes it appear.

---

### Stage 5: Filter by niche

**Goal:** users can show just one niche.

- Build the niche buttons (or a dropdown) from the niches in the data, rather than typing them out
- Include an "All" option
- Clicking a niche re-renders only matching boards

**Done when:** clicking "Tech" shows only Tech boards, and "All" shows everything.

---

### Stage 6: Search by name

**Goal:** users can type to find a board.

- Filter boards as the user types, ignoring upper/lower case
- Make search and the niche filter work together (e.g. "Tech" + "remote")
- Show a friendly "No boards found" message when nothing matches

**Done when:** search and filter work together, and an empty result shows the message.

---

### Stage 7: Deploy to Vercel 🚀

**Goal:** JoJ is live on the internet.

- Sign in to Vercel with GitHub and import the repo
- No build settings are needed, because it's a static site
- Check the live URL works on your phone
- Push a small change and check Vercel redeploys it automatically

**Done when:** you have a working `*.vercel.app` link you can share. **This is your MVP.**

> Good moment to pause: share the link with a few friends and grow `boards.json` to 30–50 boards by hand before moving on.

---

## Part 2 - Automated discovery (OpenAI)

### Stage 8: Script setup & first OpenAI call

**Goal:** a Node.js script that can talk to OpenAI.

- Create a `scripts/` folder and run `npm init`
- Install the OpenAI package
- Put your API key in a `.env` file. Check it's in `.gitignore` *before* committing anything.
- Write `scripts/discover.js` that sends a simple test prompt and prints the reply

**Done when:** `node scripts/discover.js` prints a response from OpenAI, and `git status` doesn't show `.env`.

---

### Stage 9: Discover boards

**Goal:** the script finds UK niche job boards and saves them in the same format as `boards.json`.

- Use OpenAI with web search to find UK niche job boards for one niche at a time
- Ask for the reply as JSON with the same fields as Stage 2 (name, url, niche, description)
- Save the results to `data/candidates.json`. Don't write to `boards.json` yet.
- Skip any board whose URL is already in `boards.json`

**Done when:** running the script produces a `candidates.json` of new boards that aren't duplicates.

---

### Stage 10: Review & publish

**Goal:** an easy way for you (the admin) to approve candidates.

- Simplest version: review `candidates.json` by hand, delete the bad entries, and run a small `scripts/publish.js` that merges the rest into `boards.json`
- Check each candidate's URL actually loads before publishing
- Commit and push, and Vercel updates the live site

**Done when:** you can go from "run script" to "new boards live on the site" in a few minutes.

---

## Part 3 - Is it working?

### Stage 11: Basic analytics

**Goal:** know whether people use JoJ.

- Turn on Vercel Web Analytics (free tier) for page visits
- Track clicks on "Visit board" links, so you know which boards and niches are popular

**Done when:** you can see visitors and click-throughs in the Vercel dashboard.

---

## Later (after the MVP)

Pick these up one at a time, once the MVP is live:

- **Dead board checker:** a script that flags boards whose URLs no longer load
- **Scheduled discovery:** run the discovery script automatically with Vercel Cron Jobs
- **"Suggest a board" form:** users submit boards for you to review
- **User profiles & portfolios:** the long-term vision, which needs accounts and a database
- **Beyond the UK:** add a country field to each board
