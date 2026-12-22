/* =============================================================
   games.js - Games page
   Owner: Member 2

   DONE:
     * every game in js/data/games.js is drawn as a solid 3D game
       box on a shelf, seen from the spine (styles in css/games.css)
     * hovering / keyboard focus slides a box out (CSS only)
     * clicking a box opens the Bootstrap modal #gameModal with the
       game's details and a link to booking.html?game=<id>
     * the SEARCH box works, plus results count and #noResults

   TODO (Member 2):
     * genre / players / decade dropdowns (same idea as search)
     * sort dropdown (name, newest, cheapest)
     * favourites saved in localStorage + "favourites only" button
     * read ?genre=racing from the address bar on page load
   ============================================================= */


/* -------------------------------------------------------------
   COVER ART
   Drawn in CSS from the genre colour (a glowing circle with
   scanlines), so we need no image files. Used on the box cover
   and in the modal.
   ------------------------------------------------------------- */
function buildCoverArt(game) {
  return `
    <span class="arc-cover-art" aria-hidden="true">
      <span class="arc-cover-genre">${game.genre}</span>
    </span>`
}


/* -------------------------------------------------------------
   BUILD ONE GAME BOX
   The <button> stays still and catches the mouse. Inside it,
   .arc-box-body is the box that moves. It has four faces placed
   around its centre, like the sides of a cube:
     spine  - faces the visitor
     cover  - right side, seen when the box turns
     back   - left side
     top    - lid
   data-genre picks the colours in games.css.
   ------------------------------------------------------------- */
function buildGameBox(game) {
  const label = ARC_I18N.t('games.box.label', { name: game.name })
  const shortYear = "'" + String(game.year).slice(2) // 1980 -> '80
  const players = ARC_I18N.t('games.card.players', { players: game.players })
  const price = ARC_I18N.t('games.card.price', { price: game.pricePerPlay.toFixed(2) })

  return `
    <button class="arc-box" type="button" data-id="${game.id}" data-genre="${game.genre}" aria-label="${label}">
      <span class="arc-box-body">
        <span class="arc-box-face arc-box-spine">
          <span class="arc-box-title">${game.name}</span>
          <span class="arc-box-year">${shortYear}</span>
        </span>
        <span class="arc-box-face arc-box-cover">
          ${buildCoverArt(game)}
          <span class="arc-box-name">${game.name}</span>
          <span class="arc-box-meta">${players} · ${price}</span>
          <span class="arc-box-cta">Tap for details</span>
        </span>
        <span class="arc-box-face arc-box-back"></span>
        <span class="arc-box-face arc-box-top"></span>
      </span>
      <span class="arc-box-label arc-box-label-title">${game.name}</span>
      <span class="arc-box-label arc-box-label-cta">Click for details</span>
    </button>`
}


/* -------------------------------------------------------------
   DOES THIS GAME PASS THE FILTERS?
   Returns true (show it) or false (hide it).
   To add a filter: read the dropdown's value, and return false
   when the game doesn't match. Example for genre:

     const genre = document.getElementById('genreFilter').value
     if (genre !== '' && game.genre !== genre) {
       return false
     }
   ------------------------------------------------------------- */
function gameMatchesFilters(game) {
  const searchText = document.getElementById('gamesSearch').value.trim().toLowerCase()

  // Search: hide the game if its name doesn't contain the typed text.
  if (searchText !== '' && !game.name.toLowerCase().includes(searchText)) {
    return false
  }

  return true
}


/* -------------------------------------------------------------
   DRAW THE SHELF
   Called on page load, on every filter change, and when the
   language changes.
   ------------------------------------------------------------- */
function renderGamesGrid() {
  const grid = document.getElementById('gamesGrid')
  let html = ''
  let shownCount = 0

  for (const game of GAMES) {
    if (gameMatchesFilters(game)) {
      html += buildGameBox(game)
      shownCount++
    }
  }

  grid.innerHTML = html

  document.getElementById('resultsCount').textContent = ARC_I18N.t('games.count', { count: shownCount })

  // Show "No cabinets match" only when the shelf is empty.
  document.getElementById('noResults').classList.toggle('d-none', shownCount > 0)
}


/* -------------------------------------------------------------
   DETAILS MODAL (Bootstrap)
   ------------------------------------------------------------- */

// The box that opened the modal, so focus can go back to it.
let lastOpenedBox = null

function findGameById(id) {
  return GAMES.find(function (game) {
    return game.id === id
  })
}

// Descriptions live in js/lang/games.js (data.<id>) so they can be
// translated. t() returns the key itself when nothing is found.
function getGameDescription(game) {
  const key = 'games.data.' + game.id
  const text = ARC_I18N.t(key)
  return text === key ? '' : text
}

function openGameModal(game) {
  const priceText = ARC_I18N.t('games.card.price', { price: game.pricePerPlay.toFixed(2) })

  document.getElementById('gameModalTitle').textContent = game.name

  document.getElementById('gameModalBody').innerHTML = `
    <div class="row g-4" data-genre="${game.genre}">
      <div class="col-md-5">
        <div class="arc-modal-art">${buildCoverArt(game)}</div>
      </div>
      <div class="col-md-7">
        <p class="arc-modal-desc">${getGameDescription(game)}</p>
        <dl class="arc-modal-facts">
          <dt>${ARC_I18N.t('games.modal.year')}</dt>    <dd>${game.year}</dd>
          <dt>${ARC_I18N.t('games.modal.genre')}</dt>   <dd class="arc-modal-genre">${game.genre}</dd>
          <dt>${ARC_I18N.t('games.modal.players')}</dt> <dd>${game.players}</dd>
          <dt>${ARC_I18N.t('games.modal.price')}</dt>   <dd>${priceText}</dd>
        </dl>
        <a class="arc-btn arc-btn-neon" href="booking.html?game=${game.id}">${ARC_I18N.t('games.card.book')}</a>
      </div>
    </div>`

  const modalElement = document.getElementById('gameModal')
  bootstrap.Modal.getOrCreateInstance(modalElement).show()
}

// One listener on the whole shelf ("event delegation"). The boxes
// are redrawn on every search, so listeners on each box would be
// lost; the shelf itself never changes.
function handleShelfClick(event) {
  const box = event.target.closest('.arc-box')
  if (box === null) {
    return // clicked the gap between boxes
  }

  lastOpenedBox = box
  openGameModal(findGameById(box.dataset.id))
}

// Bootstrap only returns focus automatically when a modal is opened
// with data-bs-toggle, so we do it ourselves for keyboard users.
function returnFocusToBox() {
  if (lastOpenedBox !== null && document.contains(lastOpenedBox)) {
    lastOpenedBox.focus()
  }
}


/* -------------------------------------------------------------
   START-UP
   'input' fires on every key press in the search box.
   For dropdowns use 'change' instead.
   ------------------------------------------------------------- */
document.addEventListener('DOMContentLoaded', function () {
  renderGamesGrid()
  document.getElementById('gamesSearch').addEventListener('input', renderGamesGrid)
  document.getElementById('gamesGrid').addEventListener('click', handleShelfClick)
  document.getElementById('gameModal').addEventListener('hidden.bs.modal', returnFocusToBox)
})

ARC_I18N.onChange(renderGamesGrid)
