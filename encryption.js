function deriveKey(password) {
  return CryptoJS.SHA256(password);
}

function encryptText(plainText, password) {
  const key = deriveKey(password);
  const iv = CryptoJS.enc.Hex.parse('00000000000000000000000000000000');
  const encrypted = CryptoJS.AES.encrypt(plainText, key, { iv: iv });
  return encrypted.ciphertext.toString(CryptoJS.enc.Base64);
}

function decryptText(cipherText, password) {
  const key = deriveKey(password);
  const iv = CryptoJS.enc.Hex.parse('00000000000000000000000000000000');
  const decrypted = CryptoJS.AES.decrypt(cipherText, key, { iv: iv });
  return decrypted.toString(CryptoJS.enc.Utf8);
}
