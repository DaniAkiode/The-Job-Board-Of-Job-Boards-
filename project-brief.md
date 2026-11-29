# JoJ - Project Brief

## 1. What are we actually building? (Scope)

We are building a job board of job boards: a simple web app that promotes niche job boards, so users can find boards that match what they are looking for.

One of the reasons the job market is a mess is that so many people use the same generic job boards (Indeed and LinkedIn). JoJ helps users spread their job search across job boards in their niche instead of relying on generic ones.

**Users browse a list of job boards, not individual jobs.** Each listing links out to the board itself, where the jobs are advertised.

**Target market:** the UK, for now.

## 2. What's the smallest, simplest version worth shipping (MVP)?

A web page listing UK niche job boards, grouped into niches (for example Tech, Logistics, Hospitality). Users can:

- Filter boards by niche
- Search boards by name
- Click through to a board's website

Each board listing shows: name, URL, niche, and a short description.

### How the list of boards is built and kept up to date

1. **Discovery (automated):** a script, run by the admin, uses OpenAI (with web search) to find UK niche job boards and suggest a niche and short description for each.
2. **Review (admin):** the admin (me) checks the suggestions, removes bad or dead entries, and approves the rest.
3. **Publish:** approved boards are saved to a `boards.json` file, which the website reads.

The website itself never calls OpenAI. This keeps the API key private and the site fast and free to host.

### Out of scope for the MVP

- Showing individual job listings
- User accounts and profiles
- Boards outside the UK

## 3. What are we building this with? (Tech stack)

- **Website:** HTML, CSS, vanilla JavaScript (reads `boards.json`)
- **Discovery script:** Node.js script run locally by the admin
- **AI:** OpenAI API (web search to find boards, and to categorise and describe them)
- **Hosting:** Vercel (free Hobby plan)

## 4. What's the long-term vision, beyond just the MVP?

- Users can set up a profile and display their portfolio
- Expand beyond the UK
- Users can suggest boards for the admin to review
- Run the discovery script on a schedule so new boards are found automatically

## 5. Open questions

- How do we measure whether the MVP is working? (e.g. number of click-throughs to boards)
- How often should the board list be refreshed, and how do we spot boards that have shut down?
