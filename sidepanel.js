// DOM Elements
const sourceLangSelect = document.getElementById('sourceLang');
const targetLangSelect = document.getElementById('targetLang');
const swapLangBtn = document.getElementById('swapLang');
const sourceTextArea = document.getElementById('sourceText');
const clearTextBtn = document.getElementById('clearText');
const translateTextBtn = document.getElementById('translateText');
const translatedTextDiv = document.getElementById('translatedText');
const copyResultBtn = document.getElementById('copyResult');
const charCountSpan = document.getElementById('charCount');
const loadingDiv = document.getElementById('loading');

// Language swap
swapLangBtn.addEventListener('click', () => {
  if (sourceLangSelect.value === 'auto') {
    return;
  }

  const temp = sourceLangSelect.value;
  sourceLangSelect.value = targetLangSelect.value;
  targetLangSelect.value = temp;
});

// Clear text
clearTextBtn.addEventListener('click', () => {
  sourceTextArea.value = '';
  translatedTextDiv.textContent = 'ผลการแปลจะแสดงที่นี่...';
  updateCharCount();
});

// Translate text
translateTextBtn.addEventListener('click', async () => {
  const text = sourceTextArea.value.trim();

  if (!text) {
    showMessage('กรุณาพิมพ์ข้อความที่ต้องการแปล', 'warning');
    sourceTextArea.focus();
    return;
  }

  const sourceLang = sourceLangSelect.value;
  const targetLang = targetLangSelect.value;

  await translateText(text, sourceLang, targetLang);
});

// Update character count
sourceTextArea.addEventListener('input', updateCharCount);

// Press Enter to translate (Shift+Enter for new line)
sourceTextArea.addEventListener('keydown', async (e) => {
  if (e.key === 'Enter' && !e.shiftKey) {
    e.preventDefault();
    const text = sourceTextArea.value.trim();

    if (!text) {
      return;
    }

    const sourceLang = sourceLangSelect.value;
    const targetLang = targetLangSelect.value;

    await translateText(text, sourceLang, targetLang);
  }
});

// Copy result
copyResultBtn.addEventListener('click', () => {
  const text = translatedTextDiv.textContent;
  if (text && text !== 'ผลการแปลจะแสดงที่นี่...') {
    copyToClipboard(text);
  }
});

// Functions
async function translateText(text, sourceLang, targetLang) {
  showLoading();

  try {
    translatedTextDiv.textContent = 'กำลังแปล...';

    const url = `https://translate.googleapis.com/translate_a/single?client=gtx&sl=${sourceLang}&tl=${targetLang}&dt=t&q=${encodeURIComponent(text)}`;

    const response = await fetch(url);

    if (!response.ok) {
      throw new Error('การแปลล้มเหลว');
    }

    const data = await response.json();

    let translatedText = '';
    if (data && data[0]) {
      translatedText = data[0].map(item => item[0]).join('');
    }

    if (translatedText) {
      translatedTextDiv.textContent = translatedText;

      // Auto-detect and update source language if it was set to auto
      if (sourceLang === 'auto' && data[2]) {
        const detectedLang = data[2];
        console.log('Detected language:', detectedLang);
      }
    } else {
      translatedTextDiv.textContent = 'ไม่สามารถแปลได้';
    }

  } catch (error) {
    console.error('Translation error:', error);
    translatedTextDiv.textContent = 'เกิดข้อผิดพลาดในการแปล';
    showMessage('เกิดข้อผิดพลาด: ' + error.message, 'error');
  } finally {
    hideLoading();
  }
}

function updateCharCount() {
  const count = sourceTextArea.value.length;
  charCountSpan.textContent = `${count} ตัวอักษร`;
}

function copyToClipboard(text) {
  navigator.clipboard.writeText(text).then(() => {
    const originalIcon = copyResultBtn.textContent;
    copyResultBtn.textContent = '✓';
    copyResultBtn.style.color = '#10b981';

    setTimeout(() => {
      copyResultBtn.textContent = originalIcon;
      copyResultBtn.style.color = '';
    }, 1500);
  }).catch(err => {
    console.error('Copy failed:', err);
    showMessage('ไม่สามารถคัดลอกได้', 'error');
  });
}

function showMessage(message, type = 'info') {
  // Simple alert for now, could be replaced with a toast notification
  alert(message);
}

function showLoading() {
  loadingDiv.classList.remove('hidden');
}

function hideLoading() {
  loadingDiv.classList.add('hidden');
}

// Load saved language preferences
chrome.storage.local.get(['sourceLang', 'targetLang'], (result) => {
  if (result.sourceLang) {
    sourceLangSelect.value = result.sourceLang;
  }
  if (result.targetLang) {
    targetLangSelect.value = result.targetLang;
  }
});

// Save language preferences
sourceLangSelect.addEventListener('change', () => {
  chrome.storage.local.set({ sourceLang: sourceLangSelect.value });
});

targetLangSelect.addEventListener('change', () => {
  chrome.storage.local.set({ targetLang: targetLangSelect.value });
});

// Initialize
updateCharCount();
