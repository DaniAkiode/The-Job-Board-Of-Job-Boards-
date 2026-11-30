// =========================================================
// JoJ app: loads the job boards and displays them as cards
// =========================================================

const BOARDS_URL = 'data/boards.json';

// The elements on the page we'll be filling in
const boardList = document.getElementById('board-list');
const resultsCount = document.getElementById('results-count');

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
 * and updates the "Showing X boards" text.
 */
function renderBoards(boards) {
  boardList.replaceChildren(...boards.map(createBoardCard));

  const word = boards.length === 1 ? 'board' : 'boards';
  resultsCount.textContent = `Showing ${boards.length} ${word}`;
}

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
 * Starts the app: load the boards, then show them.
 */
async function init() {
  try {
    const boards = await loadBoards();
    renderBoards(boards);
  } catch (error) {
    console.error(error);
    resultsCount.textContent =
      "Sorry, we couldn't load the job boards. Please try refreshing the page.";
  }
}

init();
