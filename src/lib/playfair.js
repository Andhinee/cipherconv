export const playfair = {
    generateMatrix(key) {
        key = key.toUpperCase().replace(/J/g, 'I').replace(/[^A-Z]/g, '');
        const alphabet = 'ABCDEFGHIKLMNOPQRSTUVWXYZ';
        const uniqueKey = [...new Set(key + alphabet)];
        const matrix = [];
        for (let i = 0; i < 5; i++) {
            matrix.push(uniqueKey.slice(i * 5, i * 5 + 5));
        }
        return matrix;
    },

    findPosition(matrix, char) {
        for (let r = 0; r < 5; r++) {
            for (let c = 0; c < 5; c++) {
                if (matrix[r][c] === char) return [r, c];
            }
        }
        return null;
    },

    processText(text) {
        text = text.toUpperCase().replace(/J/g, 'I').replace(/[^A-Z]/g, '');
        let processed = '';
        for (let i = 0; i < text.length; i++) {
            processed += text[i];
            if (i + 1 < text.length) {
                if (text[i] === text[i + 1]) {
                    processed += 'X';
                } else {
                    processed += text[i + 1];
                    i++;
                }
            } else {
                processed += 'X';
            }
        }
        return processed;
    },

    encrypt(text, key) {
        const matrix = this.generateMatrix(key);
        const prepared = this.processText(text);
        let result = '';

        for (let i = 0; i < prepared.length; i += 2) {
            const char1 = prepared[i];
            const char2 = prepared[i + 1];
            const [r1, c1] = this.findPosition(matrix, char1);
            const [r2, c2] = this.findPosition(matrix, char2);

            if (r1 === r2) {
                result += matrix[r1][(c1 + 1) % 5] + matrix[r2][(c2 + 1) % 5];
            } else if (c1 === c2) {
                result += matrix[(r1 + 1) % 5][c1] + matrix[(r2 + 1) % 5][c2];
            } else {
                result += matrix[r1][c2] + matrix[r2][c1];
            }
        }
        return result;
    },

    decrypt(text, key) {
        const matrix = this.generateMatrix(key);
        text = text.toUpperCase().replace(/[^A-Z]/g, '');
        let result = '';

        for (let i = 0; i < text.length; i += 2) {
            const char1 = text[i];
            const char2 = text[i + 1];
            const [r1, c1] = this.findPosition(matrix, char1);
            const [r2, c2] = this.findPosition(matrix, char2);

            if (r1 === r2) {
                result += matrix[r1][(c1 + 4) % 5] + matrix[r2][(c2 + 4) % 5];
            } else if (c1 === c2) {
                result += matrix[(r1 + 4) % 5][c1] + matrix[(r2 + 4) % 5][c2];
            } else {
                result += matrix[r1][c2] + matrix[r2][c1];
            }
        }
        return result;
    }
};
