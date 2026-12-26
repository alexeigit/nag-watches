const dialog = document.querySelector('dialog[aria-labelledby=video-title]');
const player = dialog.querySelector('.player');

const models = document.querySelectorAll('.collection article');
const languageLink = document.querySelector('.language a');

function syncLanguageLink() {
  const active = [...models].find(model => '#' + model.id === location.hash);
  languageLink.hash = active ? active.id : '';
}
syncLanguageLink();
window.addEventListener('hashchange', syncLanguageLink);

for (const model of models) {
  const preview = model.querySelector('.dial img');
  const label = model.querySelector('.selector span');
  const styles = [...model.querySelectorAll('.styles a')];
  let current = 0;

  function select(index) {
    styles[current].removeAttribute('aria-current');
    current = (index + styles.length) % styles.length;
    const choice = styles[current];
    choice.setAttribute('aria-current', 'true');
    preview.src = choice.href;
    preview.alt = choice.querySelector('img').alt;
    label.textContent = choice.title;
  }

  styles.forEach((choice, index) => {
    choice.addEventListener('click', event => {
      if (event.ctrlKey || event.metaKey || event.shiftKey) return;
      event.preventDefault();
      select(index);
    });
  });
  for (const button of model.querySelectorAll('[data-step]')) {
    button.addEventListener('click', () => select(current + Number(button.dataset.step)));
  }

  const movie = model.querySelector('.movie');
  if (!movie) continue;
  movie.addEventListener('click', event => {
    if (!dialog.showModal || event.ctrlKey || event.metaKey || event.shiftKey) return;
    event.preventDefault();
    const frame = document.createElement('iframe');
    frame.title = model.querySelector('h2').textContent + ' · YouTube';
    frame.allow = 'autoplay; encrypted-media; picture-in-picture; fullscreen';
    frame.referrerPolicy = 'strict-origin-when-cross-origin';
    frame.src = 'https://www.youtube-nocookie.com/embed' + movie.pathname + '?autoplay=1&playsinline=1';
    dialog.querySelector('h2').textContent = frame.title;
    dialog.querySelector('a').href = movie.href;
    player.replaceChildren(frame);
    dialog.showModal();
  });
}

dialog.querySelector('button').addEventListener('click', () => dialog.close());
dialog.addEventListener('close', () => {
  // A queued close event can arrive after the next video opens.
  if (!dialog.open) player.replaceChildren();
});
