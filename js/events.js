/* =============================================================
   events.js - Events page
   Owner: Veronica Auretta

   DONE (starter, to show the pattern):
     * lists ALL upcoming events in the right-hand column,
       each with a "Book this event" link
     * build the month calendar in #calGrid
         - weekday names in #calWeekdays, month name in #calTitle
         - #calPrev / #calNext buttons change month
         - highlight today, put a dot on days that have events
           (CSS classes ready in base.css: arc-cal-day, arc-cal-today,
            arc-cal-selected, arc-cal-has, arc-cal-other)
     * click a day -> show only that day's events (reuse
       buildEventCard below)
     * category buttons (.arc-tabs [data-cat]) filter the events
     * countdown to the next event in #nextCountdown
     * 
    TODO :
   ============================================================= */


/*variables*/
let activeCategory = '';
let selectedDate = ''; //calendar
let viewYear = new Date().getFullYear(); //calendar
let viewMonth = new Date().getMonth(); //calendar

/* -------------------------------------------------------------
   BUILD ONE EVENT CARD
   ------------------------------------------------------------- */
function buildEventCard(event) {
  // Show the date in the visitor's language, e.g. "Sat 5 Dec".
  const dateText = new Date(event.date + 'T' + event.time)
    .toLocaleDateString(ARC_I18N.locale, { weekday: 'short', day: 'numeric', month: 'short' });
  let priceText;

  if (event.price === 0) { //if the price is 0, display "Free" instead of "€0"
    priceText = 'Free';
  }
  else priceText = 'From €' + event.price;

  return `
    <article class="arc-card arc-card-pad mb-3">
      <div class="arc-card-top">
        <p class="arc-card-meta">${dateText} · ${event.time}</p>
        <span class="arc-card-cat">${event.category}</span>
      </div>
      <h3 class="arc-card-title">${event.title}</h3>
      <span class="arc-card-desc">${'Max participants: ' + event.capacity}</span>
      <p class="arc-card-meta">${priceText}</p>
      <p class="arc-card-desc">${event.description}</p>
      <a class="arc-btn arc-btn-neon mt-2" href="booking.html?event=${event.id}">
        ${ARC_I18N.t('events.day.book')}
      </a>
    </article>`;
}


/* -------------------------------------------------------------
   LIST UPCOMING EVENTS (starter - replace with "events on the
   selected day" once the calendar works)
   ------------------------------------------------------------- */
function renderEventList() {
  const container = document.getElementById('dayEvents');
  const today = new Date();
  today.setHours(0, 0, 0, 0);

  let html = '';
  for (const event of EVENTS) {
    const eventDate = new Date(event.date + 'T' + event.time);
    if (
      ((selectedDate === '' && eventDate >= today) || event.date === selectedDate) && (activeCategory === '' || event.category === activeCategory)) {
      html += buildEventCard(event);
    }
  }

  if (html === '') {
    html = `<p class="arc-muted arc-card-none arc-card-pad">${ARC_I18N.t('events.day.none')}</p>`;
  }

  container.innerHTML = html;
}
/* COUNTDOWN */

function updateCountdown() {
  const now = new Date();
  let nextEvent = null; //next event in calendar
  let nextDate = null; //next event date (formatted)

  EVENTS.forEach(event => {
    const eventDate = new Date(event.date + 'T' + event.time); //formatting together the 2 part of the date-time in EVENT

    if (eventDate > now && (nextDate === null || eventDate < nextDate)) {
      nextEvent = event;
      nextDate = eventDate;
    }
  });

  const countdownBox = document.getElementById('nextCountdown');
  if (nextEvent === null) {
    countdownBox.textContent = 'No upcoming events'; //if there are no events in the future
    return;
  }
  else {
    const diff = nextDate - now; //time left in milliseconds 
    const totalSeconds = Math.floor(diff / 1000);
    const seconds = totalSeconds % 60;
    const totalMinutes = Math.floor(totalSeconds / 60);
    const minutes = totalMinutes % 60;
    const totalHours = Math.floor(totalMinutes / 60);
    const hours = totalHours % 24;
    const days = Math.floor(totalHours / 24);
    /*adding 00 or 0 to the time format */
    const hoursText = String(hours).padStart(2, '0');
    const minutesText = String(minutes).padStart(2, '0');
    const secondsText = String(seconds).padStart(2, '0');

    let dayText = ' Days';
    if (days === 1) { dayText = ' Day'; } //singular if only 1 day remaining

    countdownBox.innerHTML = `<span class="arc-countdown-title">NEXT EVENT:</span> ${nextEvent.title} <span class="arc-countdown-title">in </span>${days}${dayText} ${hoursText}:${minutesText}:${secondsText}`;

  }
}

/* CALENDAR */

function renderCalendar() {

  const firstDay = new Date(viewYear, viewMonth, 1);
  const calTitle = document.getElementById('calTitle');
  calTitle.textContent = firstDay.toLocaleDateString(ARC_I18N.locale, { month: 'long', year: 'numeric' });

  const calWeekdays = document.getElementById('calWeekdays');
  const weekdays = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
  let weekdaysHtml = ''; //days of the week

  weekdays.forEach(day => {
    weekdaysHtml += `<div>${day}</div>`;

  })

  calWeekdays.innerHTML = weekdaysHtml;

  let firstDayIndex = firstDay.getDay() - 1; //for calendar that start with monday instead of Sunday
  const lastDay = new Date(viewYear, viewMonth + 1, 0);
  const numberOfDays = lastDay.getDate();
  let gridHtml = '';
  let today = new Date();

  if (firstDayIndex < 0) { //to convert negative result to 6 (sunday)
    firstDayIndex = 6;
  }

  for (let day = 1; day <= firstDayIndex; day++) { //dates before today 
    gridHtml += `<div class="arc-cal-day arc-cal-other"></div>`;
  }

  for (let day = 1; day <= numberOfDays; day++) {
    let classes = 'arc-cal-day';
    if (viewYear === today.getFullYear() && viewMonth === today.getMonth() && day === today.getDate()) {
      classes += ' arc-cal-today';
    }
    let hasEvent = false;
    let dateStr = viewYear + '-' + String(viewMonth + 1).padStart(2, '0') + '-' + String(day).padStart(2, '0');

    for (const event of EVENTS) {
      if (event.date === dateStr) {
        hasEvent = true;
        break;
      }

    }
    if (hasEvent) {
      classes += ' arc-cal-has';
    }

    if (dateStr === selectedDate) {
      classes += ' arc-cal-selected';
    }

    gridHtml += `<div class="${classes}" data-date="${dateStr}">${day}</div>`;
  }

  calGrid.innerHTML = gridHtml;
}


/* BUTTONS LISTENER*/
const categoryButtons = document.querySelectorAll('.arc-tabs [data-cat]');
const calPrev = document.getElementById('calPrev');//previous month button
const calNext = document.getElementById('calNext');//next month button
const calGrid = document.getElementById('calGrid');

categoryButtons.forEach(button => {
  button.addEventListener('click', () => {
    categoryButtons.forEach(otherBtn => {
      otherBtn.classList.remove('arc-chip-on');
    });

    button.classList.add('arc-chip-on');
    activeCategory = button.getAttribute('data-cat');
    renderEventList();
  });
});


calPrev.addEventListener('click', () => {
  viewMonth--;
  if (viewMonth < 0) { //if the month is less than 0, set it to december and decrease the year
    viewMonth = 11;
    viewYear--;
  }
  renderCalendar();
});

calNext.addEventListener('click', () => {
  viewMonth++;
  if (viewMonth > 11) { //if the month is greater than 11, set it to january and increase the year
    viewMonth = 0;
    viewYear++;
  }
  renderCalendar();
});

calGrid.addEventListener('click', (e) => {
  const clickDate = e.target.getAttribute('data-date');
  if (!clickDate) return;
  if (selectedDate === clickDate) {
    selectedDate = '';
  }
  else {
    selectedDate = clickDate;
  }

  renderCalendar();
  renderEventList();
});
/* -------------------------------------------------------------
   START-UP
   ------------------------------------------------------------- */
document.addEventListener('DOMContentLoaded', renderEventList);
document.addEventListener('DOMContentLoaded', renderCalendar);
document.addEventListener('DOMContentLoaded', updateCountdown);
setInterval(updateCountdown, 1000); // every one second updates the countdown
ARC_I18N.onChange(renderEventList);