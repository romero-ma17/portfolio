const menuButton = document.querySelector('.menu-toggle');
const navigation = document.querySelector('#navigation');

menuButton.addEventListener('click', () => {
  const isOpen = menuButton.getAttribute('aria-expanded') === 'true';
  menuButton.setAttribute('aria-expanded', String(!isOpen));
  navigation.classList.toggle('open', !isOpen);
});

navigation.querySelectorAll('a').forEach((link) => {
  link.addEventListener('click', () => {
    menuButton.setAttribute('aria-expanded', 'false');
    navigation.classList.remove('open');
  });
});

const timeline = document.querySelector('.timeline');
const stages = [...timeline.querySelectorAll('.timeline-item')];
let updatePending = false;

function updateTimeline() {
  const readingLine = window.innerHeight * 0.55;
  const bounds = stages.map(stage => stage.getBoundingClientRect());

  stages.forEach((stage, index) => {
    // The centre of each timeline dot sits 12px below its stage's top.
    const distance = readingLine - (bounds[index].top + 12);
    stage.classList.toggle('is-lit', distance >= 0);
    if (index < stages.length - 1) {
      const fraction = Math.max(0, Math.min(1, distance / bounds[index].height));
      stage.style.setProperty('--fill', (fraction * 100) + '%');
    }
  });
  updatePending = false;
}

function scheduleTimelineUpdate() {
  if (updatePending) return;
  updatePending = true;
  requestAnimationFrame(updateTimeline);
}

window.addEventListener('scroll', scheduleTimelineUpdate, { passive: true });
window.addEventListener('resize', scheduleTimelineUpdate);
window.addEventListener('pageshow', scheduleTimelineUpdate);
new ResizeObserver(scheduleTimelineUpdate).observe(document.body);
updateTimeline();

const commandForm = document.querySelector('.terminal-input');
const commandInput = document.querySelector('#terminal-command');
const shortcuts = document.querySelector('.terminal-shortcuts');
const result = document.querySelector('.terminal-result');

function runCommand(value) {
  const command = value.trim().toLowerCase().replace(/\s+/g, ' ');
  commandInput.value = '';
  switch (command) {
    case 'ls habilidades':
      result.textContent = 'Habilidades';
      location.hash = 'habilidades';
      document.querySelector('#habilidades').focus({ preventScroll: true });
      break;
    case 'cat contacto.txt':
      result.replaceChildren(document.querySelector('#contacto p a').cloneNode(true));
      break;
    case 'cat perfil.txt':
      result.textContent = document.querySelector('.terminal-body p').innerText.replace(/\n/g, ' · ');
      break;
    case 'ayuda':
      result.textContent = 'ls habilidades abre la sección de habilidades. cat contacto.txt muestra mi correo. cat perfil.txt muestra mi presentación.';
      break;
    default:
      result.textContent = 'Escribe ayuda para ver los comandos disponibles.';
  }
}

commandForm.addEventListener('submit', event => {
  event.preventDefault();
  runCommand(commandInput.value);
});
shortcuts.querySelectorAll('button').forEach(button => {
  button.addEventListener('click', () => runCommand(button.textContent));
});
commandForm.hidden = false;
shortcuts.hidden = false;
