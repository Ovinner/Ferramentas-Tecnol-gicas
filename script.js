// === Acessibilidade ===
const root = document.documentElement;

// Alterna um atributo booleano no elemento <html>
function toggleDataAttribute(attr) {
  const current = root.getAttribute(attr) === 'true';
  root.setAttribute(attr, String(!current));
}

// Botões de acessibilidade
document.getElementById('btn-contrast')?.addEventListener('click', () => toggleDataAttribute('data-high-contrast'));
document.getElementById('btn-font')?.addEventListener('click', () => toggleDataAttribute('data-large-font'));
document.getElementById('btn-spacing')?.addEventListener('click', () => toggleDataAttribute('data-wide-spacing'));


// === Leitura de Voz ===
let speech;
let speaking = false;

const btnSpeak = document.getElementById('btn-speak');
const mainContent = document.getElementById('maincontent');

if (btnSpeak && mainContent) {
  const btnPause = document.createElement('button');
  btnPause.id = 'btn-pause';
  btnPause.innerText = 'Pausar/Retomar';
  btnPause.style.marginLeft = '0.5rem';
  btnSpeak.parentNode.appendChild(btnPause);

  btnSpeak.addEventListener('click', () => {
    if (speaking) return;

    const content = mainContent.innerText.trim();
    if (!content) return;

    speech = new SpeechSynthesisUtterance(content);
    speech.lang = 'pt-BR';

    window.speechSynthesis.cancel(); // Cancela qualquer leitura anterior
    window.speechSynthesis.speak(speech);

    speaking = true;
    speech.onend = () => speaking = false;
  });

  btnPause.addEventListener('click', () => {
    if (!speech) return;

    if (window.speechSynthesis.speaking) {
      window.speechSynthesis.paused
        ? window.speechSynthesis.resume()
        : window.speechSynthesis.pause();
    }
  });
}


// === Cálculo de Risco ===
const form = document.getElementById('forecast-form');
const alertsList = document.getElementById('alerts');

form?.addEventListener('submit', (e) => {
  e.preventDefault();

  const rain = parseFloat(document.getElementById('rain')?.value) || 0;
  const river = parseFloat(document.getElementById('river')?.value) || 0;
  const drainage = parseInt(document.getElementById('drainage')?.value) || 5;

  const score = (rain * 1.5) + (river * 20) - (drainage * 5);

  let message = 'Risco baixo.';
  if (score > 60) message = 'Risco ALTO de enchente.';
  else if (score > 30) message = 'Risco moderado.';

  alertsList.innerHTML = `<li>${message} (índice: ${Math.round(score)})</li>`;
});


// === Mapbox ===
mapboxgl.accessToken = 'pk.eyJ1IjoiZGVtb3VzZXIiLCJhIjoiY2t2cG42d3BhMGFrcDJ2cGFjd3k0eXF0ayJ9.xZVY3Qz7aRfi6cL4Dc0XYA';

const map = new mapboxgl.Map({
  container: 'map',
  style: 'mapbox://styles/mapbox/streets-v12',
  center: [-46.6333, -23.5505],
  zoom: 12
});

map.addControl(new mapboxgl.NavigationControl());

new mapboxgl.Marker({ color: 'red' })
  .setLngLat([-46.6333, -23.5505])
  .setPopup(new mapboxgl.Popup().setText('Centro de São Paulo'))
  .addTo(map);
