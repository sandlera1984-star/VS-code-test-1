const form = document.getElementById('prompt-form');
const promptInput = document.getElementById('prompt');
const statusEl = document.getElementById('status');
const resultEl = document.getElementById('result');
const imageEl = document.getElementById('generated-image');
const downloadLink = document.getElementById('download');
const generateBtn = document.getElementById('generate-btn');

async function generateImage(prompt) {
  const response = await fetch('/api/generate', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({ prompt }),
  });

  if (!response.ok) {
    const data = await response.json().catch(() => ({}));
    throw new Error(data.error || 'Failed to generate image.');
  }

  return response.json();
}

function setLoading(isLoading) {
  generateBtn.disabled = isLoading;
  statusEl.textContent = isLoading ? 'Creating your image…' : '';
}

form.addEventListener('submit', async (event) => {
  event.preventDefault();
  const prompt = promptInput.value.trim();
  if (!prompt) {
    statusEl.textContent = 'Please enter a prompt first.';
    return;
  }

  resultEl.hidden = true;
  setLoading(true);

  try {
    const data = await generateImage(prompt);
    imageEl.src = data.url;
    downloadLink.href = data.url;
    resultEl.hidden = false;
    statusEl.textContent = 'Image ready!';
  } catch (error) {
    statusEl.textContent = error.message || 'Something went wrong.';
  } finally {
    setLoading(false);
  }
});
