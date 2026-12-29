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
  { id: 'mk2-knockout',          title: 'Mortal Kombat II Knock-Out',   date: '2027-02-20', time: '19:30', category: 'tournament', price: 10, capacity: 30, description: 'Join us for an intense Mortal Kombat II Knock-Out tournament! Show off your fighting skills and compete for the top spot.' }
];
