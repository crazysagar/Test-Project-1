const quickLinksBox = document.getElementById('quick-links');
const linkNameInput = document.getElementById('link-name');
const linkUrlInput = document.getElementById('link-url');
const addLinkBtn = document.getElementById('add-link-btn');

let quickLinks = JSON.parse(localStorage.getItem('quickLinks'));

if (!quickLinks) {
  quickLinks = [];
  quickLinksBox.querySelectorAll('a').forEach(a => {
    quickLinks.push({
      name: a.textContent,
      url: a.href
    });
  });
  localStorage.setItem('quickLinks', JSON.stringify(quickLinks));
}

function renderQuickLinks() {
  quickLinksBox.querySelectorAll('a').forEach(a => a.remove());

  quickLinks.forEach(link => {
    const a = document.createElement('a');
    a.href = link.url;
    a.target = '_blank';
    a.textContent = link.name;
    quickLinksBox.insertBefore(a, linkNameInput);
  });
}

addLinkBtn.addEventListener('click', () => {
  const name = linkNameInput.value.trim();
  let url = linkUrlInput.value.trim();

  if (!name || !url) return;

  if (!url.startsWith('http')) {
    url = 'https://' + url;
  }

  quickLinks.push({ name, url });
  localStorage.setItem('quickLinks', JSON.stringify(quickLinks));

  linkNameInput.value = '';
  linkUrlInput.value = '';

  renderQuickLinks();
});

renderQuickLinks();
