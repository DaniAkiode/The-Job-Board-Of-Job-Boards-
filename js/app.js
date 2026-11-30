// =========================================================
// JoJ app: loads the job boards, displays them as cards,
// and lets users filter by niche and search.
// =========================================================

const BOARDS_URL = 'data/boards.json';
const ALL = 'All';

// The elements on the page we'll be filling in
const boardList = document.getElementById('board-list');
const resultsCount = document.getElementById('results-count');
const nicheFilter = document.getElementById('niche-filter');
const searchInput = document.getElementById('search');
const emptyState = document.getElementById('empty-state');
const clearButton = document.getElementById('clear-filters');

// The app's "state": everything that decides what's on screen.
// Whenever one of these changes, we call update() to redraw.
const state = {
  boards: [],          // every board from boards.json
  selectedNiche: ALL,  // which niche button is active
  searchTerm: '',      // what the user has typed
};

// ---------------------------------------------------------
// Cards
// ---------------------------------------------------------

/**
 * Builds the card for one board.
 * Uses textContent (not innerHTML) so text from the JSON can never
 * be run as HTML on the page.
 */
function createBoardCard(board) {
  const card = document.createElement('li');
  card.className = 'board-card';

  const tag = document.createElement('span');
  tag.className = 'niche-tag';
  tag.textContent = board.niche;

  const name = document.createElement('h2');
  name.className = 'board-name';
  name.textContent = board.name;

  const description = document.createElement('p');
  description.className = 'board-description';
  description.textContent = board.description;

  const link = document.createElement('a');
  link.className = 'visit-link';
  link.href = board.url;
  link.target = '_blank';   // open in a new tab...
  link.rel = 'noopener';    // ...without giving that tab access to our page
  link.textContent = 'Visit board ';

  const arrow = document.createElement('span');
  arrow.setAttribute('aria-hidden', 'true');
  arrow.textContent = '→';
  link.append(arrow);

  card.append(tag, name, description, link);
  return card;
}

/**
 * Replaces whatever is in the board list with one card per board,
 * updates the "Showing X boards" text, and shows the
 * "No boards found" message if the list is empty.
 */
function renderBoards(boards) {
  boardList.replaceChildren(...boards.map(createBoardCard));

  const total = state.boards.length;
  const word = total === 1 ? 'board' : 'boards';
  resultsCount.textContent =
    boards.length === total
      ? `Showing ${total} ${word}`
      : `Showing ${boards.length} of ${total} ${word}`;

  emptyState.hidden = boards.length > 0;
}

// ---------------------------------------------------------
// Niche filter (Stage 5)
// ---------------------------------------------------------

/**
 * Gets the list of niches from the boards, with no duplicates,
 * sorted A–Z. A new niche in boards.json gets a button automatically.
 */
function getNiches(boards) {
  const niches = new Set(boards.map((board) => board.niche));
  return [...niches].sort((a, b) => a.localeCompare(b));
}

/**
 * Builds the "All" button plus one button per niche.
 */
function renderNicheButtons(niches) {
  const buttons = [ALL, ...niches].map((niche) => {
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'niche-button';
    button.textContent = niche;
    button.dataset.niche = niche;
    return button;
  });

  nicheFilter.replaceChildren(...buttons);
  updateActiveButton();
}

/**
 * Highlights the button for the selected niche.
 * aria-pressed tells screen readers which button is "on".
 */
function updateActiveButton() {
  for (const button of nicheFilter.querySelectorAll('.niche-button')) {
    const isActive = button.dataset.niche === state.selectedNiche;
    button.classList.toggle('is-active', isActive);
    button.setAttribute('aria-pressed', String(isActive));
  }
}

// ---------------------------------------------------------
// Search + filter together (Stage 6)
// ---------------------------------------------------------

/**
 * Returns only the boards that match BOTH the selected niche
 * and the search term. Search ignores upper/lower case and
 * looks at the board's name and description.
 */
function getVisibleBoards() {
  const term = state.searchTerm.trim().toLowerCase();

  return state.boards.filter((board) => {
    const matchesNiche =
      state.selectedNiche === ALL || board.niche === state.selectedNiche;

    const matchesSearch =
      term === '' ||
      board.name.toLowerCase().includes(term) ||
      board.description.toLowerCase().includes(term);

    return matchesNiche && matchesSearch;
  });
}

/**
 * Redraws the page from the current state.
 */
function update() {
  updateActiveButton();
  renderBoards(getVisibleBoards());
}

// ---------------------------------------------------------
// Event listeners
// ---------------------------------------------------------

// One listener on the button group handles clicks on every niche button
nicheFilter.addEventListener('click', (event) => {
  const button = event.target.closest('.niche-button');
  if (!button) return;

  state.selectedNiche = button.dataset.niche;
  update();
});

// 'input' fires on every keystroke, so results update as you type
searchInput.addEventListener('input', () => {
  state.searchTerm = searchInput.value;
  update();
});

clearButton.addEventListener('click', () => {
  state.selectedNiche = ALL;
  state.searchTerm = '';
  searchInput.value = '';
  update();
  searchInput.focus();
});

// ---------------------------------------------------------
// Start up
// ---------------------------------------------------------

/**
 * Fetches the boards from boards.json.
 */
async function loadBoards() {
  const response = await fetch(BOARDS_URL);

  if (!response.ok) {
    throw new Error(`Couldn't load ${BOARDS_URL} (status ${response.status})`);
  }

  return response.json();
}

/**
 * Starts the app: load the boards, build the niche buttons, then show the boards.
 */
async function init() {
  try {
    state.boards = await loadBoards();
    renderNicheButtons(getNiches(state.boards));
    update();
  } catch (error) {
    console.error(error);
    resultsCount.textContent =
      "Sorry, we couldn't load the job boards. Please try refreshing the page.";
  }
}

init();
