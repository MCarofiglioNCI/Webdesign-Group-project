// games.js
// Games page: shelf, filters, favourites and details modal
// Owener: Michele

function buildCoverArt(game) {
  const src = game.frontImg || `images/covers/placeholder-${game.genre}.png`
  return `<img class="arc-box-img" src="${src}" alt="">`
}

// The box is 3D, so every visible side is its own element: spine, cover, back and top, 
// with the title and year on the spine. The box is a button so it can be clicked or tapped, 
// and also focused and opened with Enter or Space.
function buildGameBox(game) {
  const isFavourite = favourites.includes(game.id)
  const heart = isFavourite ? '<span class="arc-box-heart">♥</span>' : ''
  const label = ARC_I18N.t('games.box.label', { name: game.name }) + (isFavourite ? ' (favourite)' : '')  
  const shortYear = "'" + String(game.year).slice(2) // 1980 -> '80
  const players = ARC_I18N.t('games.card.players', { players: game.players })
  const price = ARC_I18N.t('games.card.price', { price: game.pricePerPlay.toFixed(2) })

  let spine = `
    <span class="arc-box-title">${game.name}</span>
    <span class="arc-box-year">${heart}${shortYear}</span>`
  if (game.spineImg) {
    spine = `<img class="arc-box-img" src="${game.spineImg}" alt="">${heart}`
  }

  return `
    <button class="arc-box" type="button" data-id="${game.id}" data-genre="${game.genre}" aria-label="${label}">
      <span class="arc-box-body">
        <span class="arc-box-face arc-box-spine">
          ${spine}
        </span>
        <span class="arc-box-face arc-box-cover">
          ${buildCoverArt(game)}
          <span class="arc-box-name">${game.name}</span>
          <span class="arc-box-meta">${players} · ${price} ${heart}</span>
          <span class="arc-box-cta">Tap for details</span>
        </span>
        <span class="arc-box-face arc-box-back"></span>
        <span class="arc-box-face arc-box-top"></span>
      </span>
      <span class="arc-box-label arc-box-label-title">${game.name}</span>
      <span class="arc-box-label arc-box-label-cta">Click for details</span>
    </button>`
}

/* ---------- Favourites ----------
   A list of game ids, saved in localStorage as text */
let favourites = JSON.parse(localStorage.getItem('arc-favourites')) || []

// The heart button in the modal adds or removes the id from the favourites list.
function toggleFavourite() {
  if (favourites.includes(openGameId)) {
    favourites = favourites.filter((id) => id !== openGameId)
  } else {
    favourites.push(openGameId)
  }
  localStorage.setItem('arc-favourites', JSON.stringify(favourites))

  document.getElementById('favButton').setAttribute('aria-pressed', favourites.includes(openGameId))
  applyFilters()
}

function isFavouritesOnly() {
  return document.getElementById('favToggle').getAttribute('aria-pressed') === 'true'
}

function toggleFavouritesOnly() {
  document.getElementById('favToggle').setAttribute('aria-pressed', !isFavouritesOnly())
  applyFilters()
}

/* ---------- Filters and sorting ----------
   Adapted from my CA1 project (experiences.js) */

function renderGames(gameList) {
  let html = ''
  for (const game of gameList) {
    html += buildGameBox(game)
  }
  document.getElementById('gamesGrid').innerHTML = html
}

function populateFilters(gameList) {
  const genres = []
  const decades = []

  for (const game of gameList) {
    if (!genres.includes(game.genre)) {
      genres.push(game.genre)
    }
    if (!decades.includes(game.decade)) {
      decades.push(game.decade)
    }
  }
  genres.sort()
  decades.sort()

  fillSelect(document.getElementById('genreFilter'), genres)
  fillSelect(document.getElementById('decadeFilter'), decades)
}

function fillSelect(selectElement, values) {
  selectElement.innerHTML = '<option value="all">All</option>'

  for (const value of values) {
    const option = document.createElement('option')
    option.value = value
    option.textContent = capitalise(value)
    selectElement.appendChild(option)
  }
}

function capitalise(text) {
  return text.charAt(0).toUpperCase() + text.slice(1)
}

function applyFilters() {
  const searchText = document.getElementById('gamesSearch').value.trim().toLowerCase()
  const selectedGenre = document.getElementById('genreFilter').value
  const selectedDecade = document.getElementById('decadeFilter').value
  const selectedPlayers = parseInt(document.getElementById('playersFilter').value) || 0
  const sortBy = document.getElementById('sortSelect').value
  const filteredGames = []

  for (const game of GAMES) {
    if (
      game.name.toLowerCase().includes(searchText) &&
      (game.genre === selectedGenre || selectedGenre === 'all') &&
      (game.decade === selectedDecade || selectedDecade === 'all') &&
      game.players >= selectedPlayers &&
      (favourites.includes(game.id) || !isFavouritesOnly())
    ) {
      filteredGames.push(game)
    }
  }

  // Always sort by name first, so games with the same year or price stay in A-Z order
  filteredGames.sort((a, b) => a.name.localeCompare(b.name))

  switch (sortBy) {
    case 'newest':
      filteredGames.sort((a, b) => b.year - a.year)
      break
    case 'cheapest':
      filteredGames.sort((a, b) => a.pricePerPlay - b.pricePerPlay)
      break
  }

  renderGames(filteredGames)

  document.getElementById('resultsCount').textContent =
    `Showing ${filteredGames.length} of ${GAMES.length} cabinets`
  const noResults = document.getElementById('noResults')
  noResults.classList.toggle('d-none', filteredGames.length > 0)
  noResults.textContent = isFavouritesOnly() && favourites.length === 0
    ? 'No favourites yet. Open a game and press the heart to save it here.'
    : 'No cabinets match those filters.'
}

function resetFilters() {
  document.getElementById('gamesSearch').value = ''
  document.getElementById('genreFilter').value = 'all'
  document.getElementById('decadeFilter').value = 'all'
  document.getElementById('playersFilter').value = '0'
  document.getElementById('sortSelect').value = 'name'
  document.getElementById('favToggle').setAttribute('aria-pressed', false)
  
  applyFilters()
}

// Lets other pages link to a filtered shelf, e.g. games.html?genre=racing
function presetFilterFromUrl() {
  const genreFromUrl = new URLSearchParams(window.location.search).get('genre')
  const genreSelect = document.getElementById('genreFilter')

  // Only apply it if it matches one of the dropdown options, so a wrong URL is ignored
  for (const option of genreSelect.options) {
    if (option.value === genreFromUrl) {
      genreSelect.value = genreFromUrl
    }
  }
}

/* -------------------------------------------------------------
   DETAILS MODAL (Bootstrap)
   ------------------------------------------------------------- */

// The game shown in the modal
let openGameId = null

function findGameById(id) {
  return GAMES.find(function (game) {
    return game.id === id
  })
}

// Descriptions are in js/lang/games.js. t() returns the key itself if there is none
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
        <div class="d-flex flex-wrap align-items-center gap-3">
          <a class="arc-btn arc-btn-neon" href="booking.html?game=${game.id}">${ARC_I18N.t('games.card.book')}</a>
          <button id="favButton" class="arc-chip" type="button" aria-pressed="${favourites.includes(game.id)}">♥ Favourite</button>
        </div>      
      </div>
    </div>`

  document.getElementById('favButton').addEventListener('click', toggleFavourite)
  const modalElement = document.getElementById('gameModal')
  bootstrap.Modal.getOrCreateInstance(modalElement).show()
}

// Listener for clicks on shelf elements.
function handleShelfClick(event) {
  const box = event.target.closest('.arc-box')
  if (box === null) {
    return // clicked the gap between boxes
  }

  openGameId = box.dataset.id
  openGameModal(findGameById(openGameId))
}

// Bootstrap only returns focus automatically when a modal is opened
// with data-bs-toggle, so we do it ourselves for keyboard users.
function returnFocusToBox() {
  // The box is gone if it was just removed from the favourites being shown
  const box = document.querySelector(`.arc-box[data-id="${openGameId}"]`)
  const target = box || document.getElementById('favToggle')
  target.focus()
}

/* ---------- Start-up ---------- */
document.addEventListener('DOMContentLoaded', function () {
  populateFilters(GAMES)
  presetFilterFromUrl()
  applyFilters()

  document.getElementById('gamesSearch').addEventListener('input', applyFilters)
  document.getElementById('genreFilter').addEventListener('change', applyFilters)
  document.getElementById('playersFilter').addEventListener('change', applyFilters)
  document.getElementById('decadeFilter').addEventListener('change', applyFilters)
  document.getElementById('sortSelect').addEventListener('change', applyFilters)
  document.getElementById('resetFilters').addEventListener('click', resetFilters)

  document.getElementById('gamesGrid').addEventListener('click', handleShelfClick)
  document.getElementById('gameModal').addEventListener('hidden.bs.modal', returnFocusToBox)
  document.getElementById('favToggle').addEventListener('click', toggleFavouritesOnly)
})

// The browser refills the dropdowns after the Back button, so filter again
window.addEventListener('pageshow', applyFilters)

ARC_I18N.onChange(applyFilters)