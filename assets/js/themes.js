(() => {
  const themes = ['fruehling', 'sommer', 'herbst', 'winter', 'weihnachten', 'ostern'];

  // Gregorian Easter Sunday, using the Meeus/Jones/Butcher algorithm.
  function easterSunday(year) {
    const cycle = year % 19;
    const century = Math.floor(year / 100);
    const correction = Math.floor((century - Math.floor((century + 8) / 25) + 1) / 3);
    const moon = (19 * cycle + century - Math.floor(century / 4) - correction + 15) % 30;
    const withinCentury = year % 100;
    const offset = (32 + 2 * (century % 4) + 2 * Math.floor(withinCentury / 4) - moon - year % 4) % 7;
    const adjustment = Math.floor((cycle + 11 * moon + 22 * offset) / 451);
    const date = moon + offset - 7 * adjustment + 114;
    return Date.UTC(year, Math.floor(date / 31) - 1, date % 31 + 1);
  }

  function currentSeason(today) {
    const month = today.getMonth();
    const day = today.getDate();
    if (month === 11 && day <= 26) return 'weihnachten';
    const year = today.getFullYear();
    const daysFromEaster = (Date.UTC(year, month, day) - easterSunday(year)) / 86400000;
    if (daysFromEaster >= -14 && daysFromEaster <= 1) return 'ostern';
    if (month < 2 || month === 11) return 'winter';
    if (month < 5) return 'fruehling';
    if (month < 8) return 'sommer';
    return 'herbst';
  }

  const root = document.documentElement;
  const season = currentSeason(new Date());
  if (!themes.includes(root.dataset.theme)) root.dataset.theme = season;

  document.addEventListener('DOMContentLoaded', () => {
    const calendarSeason = { weihnachten: 'winter', ostern: 'fruehling' }[season] || season;
    document.querySelectorAll('.season-tile').forEach(tile => {
      if (tile.dataset.season === calendarSeason) tile.setAttribute('aria-current', 'date');
    });

    const header = document.querySelector('.site-header');
    document.addEventListener('click', event => {
      header.querySelectorAll('details[open]').forEach(menu => {
        if (!menu.contains(event.target)) menu.open = false;
      });
    });
    header.addEventListener('keydown', event => {
      if (event.key !== 'Escape') return;
      const menu = event.target.closest('details[open]');
      if (menu) {
        menu.open = false;
        menu.querySelector('summary').focus();
      }
    });
  });
})();
