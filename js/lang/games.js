/* =============================================================
   js/lang/games.js - the text for the Games page, in every language
   Owner: Member 2

   HOW TO USE
   * Each key here matches a data-i18n="..." in the HTML.
     Example: data-i18n="games.title" -> the "title" line below.
   * Write the English (en) version first. Other languages can be
     added later - anything missing simply shows in English.
   * Only edit YOUR file, so we never clash in git.
   * Text containing an apostrophe: use "double quotes" around it,
     e.g. title: "Dublin's arcade"
   ============================================================= */

ARC_I18N.addTranslations('games', {
  en: {
    meta: { title: 'Games | Neon Arcade',
            desc: 'Browse every arcade cabinet at Neon Arcade - filter by genre, players and decade, sort and save favourites.' },
    title: 'The cabinets',
    lead: 'Everything on the floor right now. Filter, sort, favourite - then book a session.',
    filters: { search: 'Search', searchPh: 'Search cabinets...', genre: 'Genre', players: 'Players',
               decade: 'Decade', sort: 'Sort', all: 'All', favs: '♥ Favourites only', reset: 'Reset' },
    sort: { name: 'Name A-Z', newest: 'Newest', cheapest: 'Cheapest' },
    count: '{count} cabinets',
    noResults: 'No cabinets match those filters.',
    card: { players: '{players}P', details: 'Details', book: 'Book a session', price: '€{price}/play' },
    shelfHint: 'Pick a box off the shelf to see the details.',
    box: { label: '{name} - show details', cta: 'Click for details' },
    modal: { close: 'Close', year: 'Released', genre: 'Genre',
             players: 'Players', price: 'Price' },

    /* One description per game, keyed by the id in js/data/games.js */
    data: {
      'pac-man': 'The original maze chase. Clear every dot, grab a power pellet and turn the tables on the four ghosts.',
      'galaga': 'Alien squadrons swoop down in formation. Let one capture your fighter, then win it back to fly two at once.',
      'street-fighter': 'The fighting game that started the tournament scene. Eight fighters, six buttons and a queue that never ends on Friday nights.',
      'mortal-kombat': 'Digitised fighters, secret moves and over-the-top finishers. A regular on tournament nights.',
      'outrun': 'Sit-down cabinet with a wheel, gear stick and pedals. Pick your route at every fork and beat the clock to the finish.',
      'ddr': 'Two dance pads, flashing arrows and plenty of sweat. Step in time with the music on easy, standard or heavy.',
      'time-crisis': 'Light-gun shooter with a foot pedal to duck behind cover. Team up with a friend on the linked two-player cabinet.',
      'pinball-addams': 'A four-player table full of ramps, magnets and Thing, who reaches out of his box to steal your ball.'
    }
  }
});
