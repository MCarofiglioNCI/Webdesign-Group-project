/* =============================================================
   js/data/events.js - the list of events
   Owner: Veronica Auretta

   This is the ONE place the events are stored. The Home page,
   the Events page and the Booking form all read from EVENTS.
   To add an event, copy a line and change the values.

   Each event needs:
     id        short unique name, no spaces (used in links:
               booking.html?event=retro-night-dec)
     title     the name shown on the card
     date      'YYYY-MM-DD'  e.g. '2026-12-05'
     time      'HH:MM' start time, 24h clock
     category  tournament, retro, family or private
     price     entry price in euros (0 = free)
     capacity  maximum number of people
     description  short description for the booking form
   ============================================================= */

const EVENTS = [
  { id: 'sf2-tournament',        title: 'Street Fighter II Tournament', date: '2026-12-05', time: '19:00', category: 'tournament', price: 10, capacity: 32, description: 'Join us for an epic Street Fighter II tournament! Compete against fellow gamers and show off your skills. Prizes for the top players!' },
  { id: 'retro-night-dec',       title: '80s Retro Night',              date: '2026-12-12', time: '20:00', category: 'retro',      price: 15, capacity: 60, description: 'Relive the glory days with our 80s Retro Night! Dance to the hits, play classic games, and enjoy a nostalgic evening.' },
  { id: 'family-sun',            title: 'Family Sunday - half price',   date: '2026-12-13', time: '12:00', category: 'family',     price: 5,  capacity: 40, description: 'Come enjoy a fun-filled afternoon with your family! Half-price entry for all ages.' },
  { id: 'pinball-league',        title: 'Pinball League - Round 3',     date: '2026-12-19', time: '18:30', category: 'tournament', price: 8,  capacity: 24, description: 'The third round of our exciting Pinball League! Compete for the top spot and bragging rights.' },
  { id: 'nye-lockin',            title: "New Year's Eve Lock-in",       date: '2026-12-31', time: '21:00', category: 'private',    price: 40, capacity: 80, description: 'Celebrate New Year\'s Eve with an exclusive lock-in event! Enjoy games, music, and a countdown to midnight.' },
  { id: 'ddr-battle',            title: 'DDR Battle Night',             date: '2027-01-09', time: '19:00', category: 'tournament', price: 10, capacity: 32, description: 'Join us for an exciting DDR Battle Night! Show off your dance skills and compete for the top spot.' },
  { id: 'family-classic',        title: 'Family Classic Afternoon',     date: '2027-01-10', time: '13:00', category: 'family',     price: 0,  capacity: 40, description: 'Bring the whole family for a classic arcade afternoon! Enjoy games suitable for all ages.' },
  { id: '90-fighting-classics',  title: '90s Fighting Classics',        date: '2027-01-16', time: '20:00', category: 'retro',      price: 12, capacity: 20, description: 'Relive the excitement of the 90s with our Fighting Classics event! Battle it out in classic arcade games.' },
  { id: 'private-party',         title: 'Private Party Open Evening',   date: '2027-01-22', time: '18:00', category: 'private',    price: 0,  capacity: 22, description: 'Celebrate with friends in our exclusive private party event! Enjoy games and refreshments.' },
  { id: 'ORTT',                  title: 'Out Run Time Trial',           date: '2027-01-23', time: '19:00', category: 'tournament', price: 8,  capacity: 40, description: 'Test your skills in our Out Run Time Trial! Compete for the fastest time and claim the top spot.' },
  { id: 'TCII-dup',              title: 'Time Crisis II Duo Cup',       date: '2027-01-30', time: '16:00', category: 'tournament', price: 10, capacity: 60, description: 'Join us for an exciting Time Crisis II Duo Cup! Compete in pairs and show off your teamwork skills.' },
  { id: '80-HS-Night',           title: '80s High-Score Night',         date: '2027-01-30', time: '21:00', category: 'retro',      price: 15, capacity: 22, description: 'Test your skills in our 80s High-Score Night! Compete for the top spot and claim the ultimate prize.' },
  { id: 'pinball-final',         title: 'Pinball League - Final',       date: '2027-02-06', time: '18:30', category: 'tournament', price: 10, capacity: 20, description: 'The final round of our exciting Pinball League! Compete for the ultimate prize.' },
  { id: 'family-friends',        title: 'Family & Friends Arcade Day',  date: '2027-02-14', time: '12:00', category: 'family',     price: 5,  capacity: 40, description: 'Bring your family and friends for a day of arcade fun! Enjoy games suitable for all ages.' },
  { id: 'mk2-knockout',          title: 'Mortal Kombat II Knock-Out',   date: '2027-02-20', time: '19:30', category: 'tournament', price: 10, capacity: 30, description: 'Join us for an intense Mortal Kombat II Knock-Out tournament! Show off your fighting skills and compete for the top spot.' },
  { id: 'mario-kart-jr',        title: 'Mario Kart Grand Prix - Juniors', date: '2027-03-06', time: '11:30', category: 'family',     price: 0,  capacity: 32, description: 'Friendly morning heats for younger drivers and parents alike. Free entry, prizes for the fastest lap, and classic controllers ready to go.' },
  { id: 'tekken3-cup',          title: 'Tekken 3 Saturday Cup',           date: '2027-03-06', time: '19:30', category: 'tournament', price: 10, capacity: 32, description: 'Double-elimination Tekken 3 bracket on original arcade cabinets. Warm up early and bring your best main.' },
  { id: '90s-racer-night',      title: '90s Arcade Racers Night',         date: '2027-03-13', time: '20:00', category: 'retro',      price: 12, capacity: 40, description: 'From Daytona USA to Sega Rally, spend the evening chasing lap records across our classic racing rigs.' },
  { id: 'spring-family-day',    title: 'Spring Family Free-Play',         date: '2027-03-20', time: '12:00', category: 'family',     price: 5,  capacity: 50, description: 'An easy-going afternoon with unlimited credits on selected family-friendly cabinets for all ages.' },
  { id: 'indie-private-mar',    title: 'Indie Creators Private Night',    date: '2027-03-20', time: '19:00', category: 'private',    price: 0,  capacity: 30, description: 'A closed evening for local indie developers and guests to playtest builds alongside the arcade floor.' },
  { id: 'family-hs-hunt',       title: 'Family High-Score Hunt',          date: '2027-04-03', time: '11:00', category: 'family',     price: 5,  capacity: 45, description: 'Complete our arcade stamp card across five classic games as a team to win bonus tokens and sweets.' },
  { id: 'hotd2-duo',            title: 'House of the Dead 2 Duo Run',     date: '2027-04-03', time: '16:00', category: 'tournament', price: 10, capacity: 24, description: 'Pair up for a high-score light-gun run. Accuracy counts as much as speed, with bragging rights for the top duo.' },
  { id: 'synthwave-crt-night',  title: 'Synthwave & CRT Classics Night',  date: '2027-04-03', time: '20:30', category: 'retro',      price: 15, capacity: 60, description: 'Neon lights, synthwave beats, and late-night sessions on our restored 80s and 90s CRT cabinets.' },
  { id: 'vip-lockin-apr',       title: 'VIP Arcade Lock-In Preview',      date: '2027-04-16', time: '19:00', category: 'private',    price: 25, capacity: 35, description: 'Private after-hours booking with open cabinets, welcome drinks, and reserved seating for your group.' },
  { id: 'pacman-galaga-night',  title: 'Pac-Man & Galaga Throwback',      date: '2027-04-24', time: '18:30', category: 'retro',      price: 8,  capacity: 40, description: 'Pure golden-age arcade nostalgia. Chase high scores on Pac-Man, Galaga, and Donkey Kong all evening.' },
  { id: 'pixel-art-family',     title: 'Pixel Art & Arcade Morning',      date: '2027-05-08', time: '12:00', category: 'family',     price: 0,  capacity: 35, description: 'Free creative drop-in session for kids and parents: design your own arcade sprite, then hit the machines.' },
  { id: 'kof98-showdown',       title: "King of Fighters '98 Showdown",   date: '2027-05-08', time: '19:00', category: 'tournament', price: 12, capacity: 32, description: 'Three-on-three team battles in one of the greatest fighters ever made. Brackets lock 15 minutes before start.' },
  { id: 'sega-capcom-night',    title: '90s Sega & Capcom Spotlight',     date: '2027-05-22', time: '18:00', category: 'retro',      price: 10, capacity: 40, description: 'A curated lineup celebrating the golden era of Sega and Capcom beat-em-ups, shooters, and fighters.' },
  { id: 'collectors-private',   title: 'Retro Collectors Private Social', date: '2027-05-22', time: '21:00', category: 'private',    price: 20, capacity: 25, description: 'Swap tips, talk cabinet restoration, and enjoy private access to our rarest machines after closing.' },
  { id: 'family-arcade-wknd',   title: 'Family Arcade Weekend',           date: '2027-06-19', time: '12:30', category: 'family',     price: 5,  capacity: 50, description: 'Grab the whole crew for reduced-price afternoon play on co-op classics, air hockey, and redemption games.' },
  { id: 'neogeo-night',         title: 'Neo Geo Classics Night',          date: '2027-06-19', time: '20:00', category: 'retro',      price: 14, capacity: 36, description: 'Crisp pixel art and arcade-perfect sound: celebrate Metal Slug, Fatal Fury, and Samurai Shodown late into the night.' },
  { id: 'summer-private-jul',   title: 'Summer Corporate Social',         date: '2027-07-17', time: '18:30', category: 'private',    price: 30, capacity: 45, description: 'Private summer venue hire featuring custom leaderboard challenges, drinks, and full floor access.' },
  { id: 'aug-family-sunday',    title: 'Summer Family Sunday',            date: '2027-08-01', time: '12:00', category: 'family',     price: 0,  capacity: 45, description: 'Kick off August with free entry for kids and families across our multi-player and retro zones.' }
];
