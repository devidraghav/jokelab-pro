const $ = id => document.getElementById(id);
const next = $('next'), reveal = $('reveal'), copy = $('copy'), share = $('share');
const question = $('joke-title'), punchline = $('punchline'), pill = $('category-pill');
const category = $('category'), message = $('message');
let activeJoke = null;
let revealed = false;
let controller = null;
function showPunchline() {
  if (!activeJoke) return;
  revealed = true;
  punchline.classList.remove('hidden');
  punchline.textContent = activeJoke.punchline;
  reveal.disabled = true;
}
function setBusy(busy) {
  next.disabled = busy;
  next.textContent = busy ? 'Finding a good one…' : 'Surprise me ↗';
}
async function getJoke() {
  if (controller) controller.abort();
  controller = new AbortController();
  setBusy(true); message.textContent = '';
  const params = new URLSearchParams({ category: category.value });
  if (activeJoke) params.set('exclude', String(activeJoke.id));
  try {
    const response = await fetch(`/api/jokes/random?${params}`, {signal: controller.signal});
    if (!response.ok) throw new Error(`Server returned ${response.status}`);
    const joke = await response.json();
    if (!joke || typeof joke.setup !== 'string' || typeof joke.punchline !== 'string') throw new Error('Unexpected data');
    activeJoke = joke; revealed = false;
    question.textContent = joke.setup;
    pill.textContent = joke.category.toUpperCase() + ' HUMOR';
    punchline.textContent = 'Tap “Reveal punchline” for the twist.';
    punchline.classList.remove('hidden');
    reveal.disabled = false; copy.disabled = false; share.disabled = false;
  } catch (error) {
    if (error.name !== 'AbortError') message.textContent = 'Could not load a joke. Check your connection and try again.';
  } finally { setBusy(false); }
}
next.addEventListener('click', getJoke);
category.addEventListener('change', () => {activeJoke = null; getJoke();});
reveal.addEventListener('click', showPunchline);
copy.addEventListener('click', async () => {
  if (!activeJoke) return;
  showPunchline();
  const text = `${activeJoke.setup}
${activeJoke.punchline}`;
  try { await navigator.clipboard.writeText(text); message.textContent = 'Copied to clipboard!'; }
  catch { message.textContent = 'Clipboard unavailable. You can select the joke to copy it.'; }
});
share.addEventListener('click', async () => {
  if (!activeJoke) return;
  showPunchline();
  const text = `${activeJoke.setup}
${activeJoke.punchline}`;
  if (navigator.share) {
    try { await navigator.share({title:'JokeLab',text}); }
    catch (error) { if (error.name !== 'AbortError') message.textContent='Sharing failed. Try Copy joke.'; }
  } else { message.textContent = 'Sharing is not available here. Try Copy joke.'; }
});
getJoke();
