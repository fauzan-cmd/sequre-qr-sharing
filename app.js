window.addEventListener('DOMContentLoaded', function () {
  const plainTextInput = document.getElementById('plainText');
  const keyInput = document.getElementById('keyInput');
  const cipherTextInput = document.getElementById('cipherText');
  const decryptedTextInput = document.getElementById('decryptedText');
  const encryptButton = document.getElementById('encryptBtn');
  const decryptButton = document.getElementById('decryptBtn');

  if (!plainTextInput || !keyInput || !cipherTextInput || !decryptedTextInput || !encryptButton || !decryptButton) {
    return;
  }

  encryptButton.addEventListener('click', function () {
    const cipherText = encryptText(plainTextInput.value, keyInput.value);
    cipherTextInput.value = cipherText;
    decryptedTextInput.value = '';
    generateQrCode(cipherText, 'qrcode');
  });

  decryptButton.addEventListener('click', function () {
    const plainText = decryptText(cipherTextInput.value, keyInput.value);
    decryptedTextInput.value = plainText;
    generateQrCode(cipherTextInput.value, 'qrcode');
  });
});
