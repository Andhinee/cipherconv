export const hill = {
    // Simple 2x2 matrix implementation for Hill Cipher
    encrypt(text, keyMatrix) {
        // text should contain only letters and length should be even for 2x2
        text = text.toUpperCase().replace(/[^A-Z]/g, '');
        if (text.length % 2 !== 0) text += 'X';

        let result = '';
        for (let i = 0; i < text.length; i += 2) {
            const p1 = text.charCodeAt(i) - 65;
            const p2 = text.charCodeAt(i + 1) - 65;

            const c1 = (keyMatrix[0][0] * p1 + keyMatrix[0][1] * p2) % 26;
            const c2 = (keyMatrix[1][0] * p1 + keyMatrix[1][1] * p2) % 26;

            result += String.fromCharCode(c1 + 65) + String.fromCharCode(c2 + 65);
        }
        return result;
    },

    decrypt(text, keyMatrix) {
        text = text.toUpperCase().replace(/[^A-Z]/g, '');
        const det = (keyMatrix[0][0] * keyMatrix[1][1] - keyMatrix[0][1] * keyMatrix[1][0]) % 26;
        const invDet = this.modInverse((det + 26) % 26, 26);

        if (invDet === null) throw new Error("Matrix is not invertible mod 26");

        const invMatrix = [
            [(keyMatrix[1][1] * invDet) % 26, ((-keyMatrix[0][1] * invDet) % 26 + 26) % 26],
            [((-keyMatrix[1][0] * invDet) % 26 + 26) % 26, (keyMatrix[0][0] * invDet) % 26]
        ];

        let result = '';
        for (let i = 0; i < text.length; i += 2) {
            const c1 = text.charCodeAt(i) - 65;
            const c2 = text.charCodeAt(i + 1) - 65;

            const p1 = (invMatrix[0][0] * c1 + invMatrix[0][1] * c2) % 26;
            const p2 = (invMatrix[1][0] * c1 + invMatrix[1][1] * c2) % 26;

            result += String.fromCharCode(p1 + 65) + String.fromCharCode(p2 + 65);
        }
        return result;
    },

    modInverse(a, m) {
        for (let x = 1; x < m; x++) {
            if (((a % m) * (x % m)) % m === 1) {
                return x;
            }
        }
        return null;
    }
};
