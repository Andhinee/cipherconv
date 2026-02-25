export const vigenere = {
  encrypt(text, key) {
    let result = '';
    key = key.toUpperCase().replace(/[^A-Z]/g, '');
    if (key.length === 0) return text;
    
    let keyIndex = 0;
    for (let char of text) {
      if (char.match(/[a-z]/i)) {
        const isUpperCase = char === char.toUpperCase();
        const textCharVal = char.toUpperCase().charCodeAt(0) - 65;
        const keyCharVal = key[keyIndex % key.length].charCodeAt(0) - 65;
        const encryptedVal = (textCharVal + keyCharVal) % 26;
        const encryptedChar = String.fromCharCode(encryptedVal + 65);
        result += isUpperCase ? encryptedChar : encryptedChar.toLowerCase();
        keyIndex++;
      } else {
        result += char;
      }
    }
    return result;
  },

  decrypt(text, key) {
    let result = '';
    key = key.toUpperCase().replace(/[^A-Z]/g, '');
    if (key.length === 0) return text;

    let keyIndex = 0;
    for (let char of text) {
      if (char.match(/[a-z]/i)) {
        const isUpperCase = char === char.toUpperCase();
        const textCharVal = char.toUpperCase().charCodeAt(0) - 65;
        const keyCharVal = key[keyIndex % key.length].charCodeAt(0) - 65;
        const decryptedVal = (textCharVal - keyCharVal + 26) % 26;
        const decryptedChar = String.fromCharCode(decryptedVal + 65);
        result += isUpperCase ? decryptedChar : decryptedChar.toLowerCase();
        keyIndex++;
      } else {
        result += char;
      }
    }
    return result;
  }
};
