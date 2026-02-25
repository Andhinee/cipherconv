function gcd(a, b) {
    while (b) {
        a %= b;
        [a, b] = [b, a];
    }
    return a;
}

function modInverse(a, m) {
    for (let x = 1; x < m; x++) {
        if (((a % m) * (x % m)) % m === 1) {
            return x;
        }
    }
    return null;
}

export const affine = {
    encrypt(text, a, b) {
        if (gcd(a, 26) !== 1) {
            throw new Error("'a' must be coprime to 26");
        }
        let result = '';
        for (let char of text) {
            if (char.match(/[a-z]/i)) {
                const isUpperCase = char === char.toUpperCase();
                const x = char.toUpperCase().charCodeAt(0) - 65;
                const encryptedVal = (a * x + b) % 26;
                const encryptedChar = String.fromCharCode(((encryptedVal % 26) + 26) % 26 + 65);
                result += isUpperCase ? encryptedChar : encryptedChar.toLowerCase();
            } else {
                result += char;
            }
        }
        return result;
    },

    decrypt(text, a, b) {
        const aInv = modInverse(a, 26);
        if (aInv === null) {
            throw new Error("No modular inverse for 'a'");
        }
        let result = '';
        for (let char of text) {
            if (char.match(/[a-z]/i)) {
                const isUpperCase = char === char.toUpperCase();
                const y = char.toUpperCase().charCodeAt(0) - 65;
                const decryptedVal = (aInv * (y - b)) % 26;
                const decryptedChar = String.fromCharCode(((decryptedVal % 26) + 26) % 26 + 65);
                result += isUpperCase ? decryptedChar : decryptedChar.toLowerCase();
            } else {
                result += char;
            }
        }
        return result;
    }
};
