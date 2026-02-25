import './style.css'
import { vigenere } from './lib/vigenere.js'
import { affine } from './lib/affine.js'
import { playfair } from './lib/playfair.js'
import { hill } from './lib/hill.js'
import { Enigma } from './lib/enigma.js'

const state = {
  activeCipher: 'vigenere',
  inputText: '',
  resultText: ''
};

const uiTemplates = {
  vigenere: `
    <div class="input-group">
      <label>Teks Input</label>
      <textarea id="val-input" placeholder="Masukkan teks untuk enkripsi/dekripsi..."></textarea>
    </div>
    <div class="controls-grid">
      <div class="input-group">
        <label>Kunci (String)</label>
        <input type="text" id="val-key" placeholder="misal: KATA_KUNCI">
      </div>
    </div>
  `,
  affine: `
    <div class="input-group">
      <label>Teks Input</label>
      <textarea id="val-input" placeholder="Masukkan teks untuk enkripsi/dekripsi..."></textarea>
    </div>
    <div class="controls-grid">
      <div class="input-group">
        <label>Faktor 'a' (Koprim ke 26)</label>
        <input type="number" id="val-a" value="5">
      </div>
      <div class="input-group">
        <label>Pergeseran 'b'</label>
        <input type="number" id="val-b" value="8">
      </div>
    </div>
  `,
  playfair: `
    <div class="input-group">
      <label>Teks Input</label>
      <textarea id="val-input" placeholder="Masukkan teks untuk enkripsi/dekripsi..."></textarea>
    </div>
    <div class="controls-grid">
      <div class="input-group">
        <label>Kunci (String)</label>
        <input type="text" id="val-key" placeholder="misal: RAHASIA">
      </div>
    </div>
  `,
  hill: `
    <div class="input-group">
      <label>Teks Input</label>
      <textarea id="val-input" placeholder="Masukkan teks untuk enkripsi/dekripsi..."></textarea>
    </div>
    <div class="controls-grid">
      <div class="input-group">
        <label>Matriks [0,0]</label>
        <input type="number" id="val-m00" value="3">
      </div>
      <div class="input-group">
        <label>Matriks [0,1]</label>
        <input type="number" id="val-m01" value="3">
      </div>
      <div class="input-group">
        <label>Matriks [1,0]</label>
        <input type="number" id="val-m10" value="2">
      </div>
      <div class="input-group">
        <label>Matriks [1,1]</label>
        <input type="number" id="val-m11" value="5">
      </div>
    </div>
  `,
  enigma: `
    <div class="input-group">
      <label>Teks Input</label>
      <textarea id="val-input" placeholder="Masukkan teks untuk enkripsi..."></textarea>
    </div>
    <div class="controls-grid">
      <div class="input-group">
        <label>Rotor (misal: 1,2,3)</label>
        <input type="text" id="val-rotors" value="1,2,3">
      </div>
      <div class="input-group">
        <label>Posisi (misal: 0,0,0)</label>
        <input type="text" id="val-pos" value="0,0,0">
      </div>
    </div>
    <p style="font-size: 0.8rem; color: var(--text-muted);">*Operasi enkripsi dan dekripsi Enigma adalah sama untuk pengaturan yang sama.</p>
  `
};

function renderUI() {
  const container = document.getElementById('cipher-ui');
  container.innerHTML = uiTemplates[state.activeCipher] + `
    <div class="actions">
      <button class="btn-primary" id="btn-encrypt">${state.activeCipher === 'enigma' ? 'Proses' : 'Enkripsi'}</button>
      ${state.activeCipher !== 'enigma' ? '<button class="btn-secondary" id="btn-decrypt">Dekripsi</button>' : ''}
    </div>
  `;

  document.getElementById('btn-encrypt').addEventListener('click', () => handleAction('encrypt'));
  if (state.activeCipher !== 'enigma') {
    document.getElementById('btn-decrypt').addEventListener('click', () => handleAction('decrypt'));
  }
}

function handleAction(type) {
  const input = document.getElementById('val-input').value;
  let result = '';

  try {
    switch (state.activeCipher) {
      case 'vigenere':
        const vKey = document.getElementById('val-key').value;
        result = type === 'encrypt' ? vigenere.encrypt(input, vKey) : vigenere.decrypt(input, vKey);
        break;
      case 'affine':
        const a = parseInt(document.getElementById('val-a').value);
        const b = parseInt(document.getElementById('val-b').value);
        result = type === 'encrypt' ? affine.encrypt(input, a, b) : affine.decrypt(input, a, b);
        break;
      case 'playfair':
        const pKey = document.getElementById('val-key').value;
        result = type === 'encrypt' ? playfair.encrypt(input, pKey) : playfair.decrypt(input, pKey);
        break;
      case 'hill':
        const m00 = parseInt(document.getElementById('val-m00').value);
        const m01 = parseInt(document.getElementById('val-m01').value);
        const m10 = parseInt(document.getElementById('val-m10').value);
        const m11 = parseInt(document.getElementById('val-m11').value);
        const matrix = [[m00, m01], [m10, m11]];
        result = type === 'encrypt' ? hill.encrypt(input, matrix) : hill.decrypt(input, matrix);
        break;
      case 'enigma':
        const rotors = document.getElementById('val-rotors').value.split(',').map(Number);
        const pos = document.getElementById('val-pos').value.split(',').map(Number);
        const enigma = new Enigma(rotors, pos);
        result = enigma.encrypt(input);
        break;
    }
    document.getElementById('result-text').textContent = result;
  } catch (err) {
    alert(err.message);
  }
}

// Sidebar Navigation
document.querySelectorAll('.nav-item').forEach(item => {
  item.addEventListener('click', () => {
    document.querySelectorAll('.nav-item').forEach(i => i.classList.remove('active'));
    item.classList.add('active');
    state.activeCipher = item.dataset.cipher;
    renderUI();
  });
});

// Copy button
document.getElementById('copy-btn').addEventListener('click', () => {
  const text = document.getElementById('result-text').textContent;
  if (text && text !== 'Hasil Anda akan muncul di sini...') {
    navigator.clipboard.writeText(text);
    const btn = document.getElementById('copy-btn');
    btn.textContent = 'Tersalin!';
    setTimeout(() => btn.textContent = 'Salin', 2000);
  }
});

// Initial render
renderUI();
