function generateQrCode(text, containerId) {
  const container = document.getElementById(containerId);
  if (!container) {
    return;
  }

  container.innerHTML = '';
  container.style.minHeight = '240px';
  container.style.display = 'flex';
  container.style.alignItems = 'center';
  container.style.justifyContent = 'center';

  new QRCode(container, {
    text: text,
    width: 220,
    height: 220,
    colorDark: '#000000',
    colorLight: '#ffffff'
  });
}
