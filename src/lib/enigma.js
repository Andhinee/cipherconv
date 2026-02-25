export class Enigma {
    constructor(rotors = [1, 2, 3], positions = [0, 0, 0], rings = [0, 0, 0], reflector = 'B') {
        // Standard Enigma Rotors
        this.ROTOR_CONFIG = {
            1: { wire: 'EKMFLGDQVZNTOWYHXUSPAIBRCJ', notch: 'Q' },
            2: { wire: 'AJDKSIRUXBLHWTMCQGZNPYFVOE', notch: 'E' },
            3: { wire: 'BDFHJLCPRTXVZNYEIWGAKMUSQO', notch: 'V' }
        };
        this.REFLECTORS = {
            'A': 'EJMZALYXVBWFCRQUONTSPIKHGD',
            'B': 'YRUHQSLDPXNGOKMIEBFZCWVJAT'
        };

        this.rotors = rotors.map(r => ({ ...this.ROTOR_CONFIG[r] }));
        this.positions = positions;
        this.rings = rings;
        this.reflector = this.REFLECTORS[reflector];
    }

    processChar(char) {
        if (!char.match(/[A-Z]/)) return char;

        // Step rotors
        this.step();

        let signal = char.charCodeAt(0) - 65;

        // Forward through rotors (right to left: 2, 1, 0)
        for (let i = 2; i >= 0; i--) {
            signal = this.passRotorForward(signal, i);
        }

        // Reflector
        signal = this.reflector[signal].charCodeAt(0) - 65;

        // Backward through rotors (left to right: 0, 1, 2)
        for (let i = 0; i <= 2; i++) {
            signal = this.passRotorBackward(signal, i);
        }

        return String.fromCharCode(signal + 65);
    }

    step() {
        // Double stepping
        const r1Notch = this.rotors[1].notch.charCodeAt(0) - 65;
        const r2Notch = this.rotors[2].notch.charCodeAt(0) - 65;

        if (this.positions[1] === r1Notch) {
            this.positions[0] = (this.positions[0] + 1) % 26;
            this.positions[1] = (this.positions[1] + 1) % 26;
        } else if (this.positions[2] === r2Notch) {
            this.positions[1] = (this.positions[1] + 1) % 26;
        }
        this.positions[2] = (this.positions[2] + 1) % 26;
    }

    passRotorForward(signal, rotorIdx) {
        const pos = this.positions[rotorIdx];
        const ring = this.rings[rotorIdx];
        const shift = (pos - ring + 26) % 26;

        const input = (signal + shift) % 26;
        const mapped = this.rotors[rotorIdx].wire[input].charCodeAt(0) - 65;
        return (mapped - shift + 26) % 26;
    }

    passRotorBackward(signal, rotorIdx) {
        const pos = this.positions[rotorIdx];
        const ring = this.rings[rotorIdx];
        const shift = (pos - ring + 26) % 26;

        const input = (signal + shift) % 26;
        const char = String.fromCharCode(input + 65);
        const mapped = this.rotors[rotorIdx].wire.indexOf(char);
        return (mapped - shift + 26) % 26;
    }

    encrypt(text) {
        return text.toUpperCase().split('').map(c => this.processChar(c)).join('');
    }
}
