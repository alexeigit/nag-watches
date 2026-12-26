import {drawA4} from './render.js';

const card = document.querySelector('#nag-a4');
const modal = document.querySelector('#fitting');
const trigger = card.querySelector('.try-on');
const link = card.querySelector('.dial');
const image = link.querySelector('img');
const gallery = [...card.querySelectorAll('.styles a')];
const en = document.documentElement.lang === 'en';
const canvas = modal.querySelector('canvas');
const level = modal.querySelector('input[type=range]');
const aod = modal.querySelector('input[type=checkbox]');
const status = modal.querySelector('[role=status]');
const sampleText = status.textContent;
const fields = [...modal.querySelectorAll('[data-key]')];
const colors = ['sapphire', 'emerald', 'graphite', 'burgundy', 'amethyst', 'bronze'];
const textures = new Map();
const custom = document.createElement('canvas');
custom.width = custom.height = canvas.width;
custom.setAttribute('role', 'img');
custom.hidden = true;
link.append(custom);

let selection;
let draft;
let frameId = 0;

function preset(index) {
  const bg = index % 6;
  return {
    background: bg, hands: [0, 1, 3, 2, 4, 5][bg], variant: bg % 2,
    markers: (bg + 1) % 3, digits: bg % 3, charge: 85, ambient: index === 6
  };
}

function texture(index) {
  if (!textures.has(index)) {
    const photo = new Image();
    photo.src = new URL(colors[index] + '.webp', import.meta.url);
    textures.set(index, photo.decode().then(() => photo));
  }
  return textures.get(index);
}

async function render() {
  const request = ++frameId;
  const labels = [];
  for (const field of fields) {
    for (const button of field.querySelectorAll('button')) {
      const active = Number(button.value) === draft[field.dataset.key];
      button.setAttribute('aria-pressed', String(active));
      if (active) {
        labels.push(button.title || button.textContent);
        const output = field.querySelector('output');
        if (output) output.value = button.title;
      }
    }
  }
  level.value = draft.charge;
  level.disabled = aod.checked = draft.ambient;
  level.nextElementSibling.value = draft.ambient ? '—' : draft.charge + '%';
  const done = modal.querySelector('.done');
  done.disabled = true;
  try {
    const background = draft.ambient ? null : await texture(draft.background);
    if (frameId !== request) return;
    drawA4(canvas, background, {...draft, en, variant: draft.variant ? 'b' : 'a'});
    canvas.setAttribute('aria-label', 'NAG-A4 · ' + labels.join(' · ') + (draft.ambient ? ' · AOD' : ''));
    status.textContent = sampleText;
    done.disabled = false;
  } catch {
    textures.delete(draft.background);
    if (frameId === request) status.textContent = en ? 'Preview unavailable. Try another color.' : 'Не удалось загрузить фон. Выберите другой цвет.';
  }
}

function openPreview(event) {
  if (event.ctrlKey || event.metaKey || event.shiftKey) return;
  event.preventDefault();
  const index = gallery.findIndex(item => item.hasAttribute('aria-current'));
  draft = selection ? {...selection} : preset(Math.max(0, index));
  canvas.getContext('2d').drawImage(selection ? custom : image, 0, 0, canvas.width, canvas.height);
  modal.showModal();
  modal.scrollTop = 0;
  render();
}

for (const field of fields) {
  field.addEventListener('click', event => {
    const button = event.target.closest('button');
    if (!button) return;
    draft[field.dataset.key] = Number(button.value);
    if (field.dataset.key === 'background') draft.ambient = false;
    render();
  });
}

level.addEventListener('input', () => { draft.charge = Number(level.value); render(); });
aod.addEventListener('change', () => { draft.ambient = aod.checked; render(); });
modal.querySelector('.dismiss').addEventListener('click', () => modal.close());
modal.querySelector('.done').addEventListener('click', () => {
  custom.getContext('2d').drawImage(canvas, 0, 0);
  custom.setAttribute('aria-label', canvas.getAttribute('aria-label'));
  custom.hidden = false;
  image.hidden = true;
  selection = {...draft};
  for (const item of gallery) item.removeAttribute('aria-current');
  const label = fields.slice(0, 2).map(field => field.querySelector('output').value).join(' · ');
  card.querySelector('.selector span').textContent = draft.ambient ? gallery[6].title : label;
  modal.close();
});

card.addEventListener('click', event => {
  if (!event.target.closest('.styles a, [data-step]') || event.ctrlKey || event.metaKey || event.shiftKey) return;
  selection = null;
  custom.hidden = true;
  image.hidden = false;
  link.href = image.src;
});

if (modal.showModal && canvas.getContext('2d')?.roundRect && Image.prototype.decode) {
  trigger.hidden = false;
  link.setAttribute('aria-haspopup', 'dialog');
  trigger.addEventListener('click', openPreview);
  link.addEventListener('click', openPreview);
  document.querySelector('.language a').addEventListener('click', event => {
    if (location.hash === '#nag-a4') event.currentTarget.hash = 'nag-a4';
  });
}
