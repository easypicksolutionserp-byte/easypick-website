/* =========================================================
   User manual page. Header shadow and phone menu come from
   script.js; this file adds:
   1. Search   2. Contents follows the reading place
   3. Contents panel on phone and tablet
   ========================================================= */

// ---------- 1. Search ----------
// Shows only the topics that contain every typed word.
function topicMatches(topic, words) {
  const text = topic.textContent.toLowerCase();
  return words.every((word) => text.includes(word));
}

// Hides contents links whose topic is hidden, and empty chapters.
function updateContentsList() {
  document.querySelectorAll('.toc-chapter').forEach((chapter) => {
    let visibleLinks = 0;
    chapter.querySelectorAll('a').forEach((link) => {
      const topic = document.querySelector(link.getAttribute('href'));
      link.parentElement.hidden = topic.hidden;
      if (!topic.hidden) visibleLinks += 1;
    });
    chapter.hidden = visibleLinks === 0;
  });
}

function showSearchResult(query, found) {
  const result = document.getElementById('search-result');
  if (query === '') result.textContent = '';
  else if (found === 1) result.textContent = '1 topic found. Scroll down to read it.';
  else result.textContent = found + ' topics found. Scroll down to read them.';
  document.getElementById('no-results').hidden = !(query !== '' && found === 0);
}

function runSearch(query) {
  const words = query.toLowerCase().split(/\s+/).filter(Boolean);
  let found = 0;

  document.querySelectorAll('.topic').forEach((topic) => {
    topic.hidden = words.length > 0 && !topicMatches(topic, words);
    if (!topic.hidden) found += 1;
  });
  document.querySelectorAll('.chapter').forEach((chapter) => {
    chapter.hidden = chapter.querySelectorAll('.topic:not([hidden])').length === 0;
  });

  updateContentsList();
  showSearchResult(words.join(' '), found);
}

function setupSearch() {
  const box = document.getElementById('manual-search');
  let timer = null;
  box.addEventListener('input', () => {
    clearTimeout(timer);                       // wait until typing pauses
    timer = setTimeout(() => runSearch(box.value), 200);
  });
  box.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') { box.value = ''; runSearch(''); }
    if (event.key === 'Enter') {
      const first = document.querySelector('.topic:not([hidden])');
      if (first) first.scrollIntoView({ behavior: 'smooth' });
    }
  });
}

// ---------- 2. Contents follows the reading place ----------
// Marks the link of the topic now on screen and opens its chapter.
function markCurrentTopic(topicId) {
  document.querySelectorAll('.toc-chapter a.is-active')
    .forEach((link) => link.classList.remove('is-active'));
  const link = document.querySelector('.toc-chapter a[href="#' + topicId + '"]');
  if (!link) return;
  link.classList.add('is-active');
  link.closest('details').open = true;
}

function setupReadingPlace() {
  if (!('IntersectionObserver' in window)) return;
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) markCurrentTopic(entry.target.id);
    });
  }, { rootMargin: '-20% 0px -70% 0px' });   // the band near the top of the screen
  document.querySelectorAll('.topic').forEach((topic) => observer.observe(topic));
}

// ---------- 3. Contents panel on phone and tablet ----------
function setContentsOpen(isOpen) {
  document.getElementById('manual-toc').classList.toggle('is-open', isOpen);
  document.getElementById('toc-open').setAttribute('aria-expanded', String(isOpen));
}

function setupContentsPanel() {
  document.getElementById('toc-open').addEventListener('click', () => setContentsOpen(true));
  document.getElementById('toc-close').addEventListener('click', () => setContentsOpen(false));
  // Close the panel after a topic is chosen
  document.querySelectorAll('#toc-links a').forEach((link) => {
    link.addEventListener('click', () => setContentsOpen(false));
  });
}

// ---------- Start everything ----------
setupSearch();
setupReadingPlace();
setupContentsPanel();
