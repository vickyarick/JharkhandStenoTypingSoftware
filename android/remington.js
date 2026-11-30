/**
 * Jharkhand Steno & Typing Software — Physical OTG Keyboard Input Engine
 * Supports: English, Hindi Remington GAIL (Unicode Mangal), Kruti Dev 010, and InScript
 */

(function (window) {
    'use strict';

    // Remington GAIL physical key mappings to Unicode Hindi
    const remingtonGailUnshifted = {
        'q': 'ु', 'w': 'ू', 'e': 'म', 'r': 'त', 't': 'ज', 'y': 'ल', 'u': 'न', 'i': 'प', 'o': 'व', 'p': 'च', '[': 'ख्', ']': ',',
        'a': 'ं', 's': 'े', 'd': 'क', 'f': 'ि', 'g': 'ह', 'h': 'ी', 'j': 'र', 'k': 'ा', 'l': 'स', ';': 'य', "'": 'श्',
        'z': '्र', 'x': 'ग', 'c': 'ब', 'v': 'अ', 'b': 'इ', 'n': 'द', 'm': 'उ', ',': 'ए', '.': 'ण्', '/': 'ध्',
        '`': '़', '1': '१', '2': '२', '3': '३', '4': '४', '5': '५', '6': '६', '7': '७', '8': '८', '9': '९', '0': '०', '-': '-', '=': 'ृ'
    };

    const remingtonGailShifted = {
        'Q': 'फ', 'W': 'ॉ', 'E': 'म्', 'R': 'त्', 'T': 'ज्', 'Y': 'ल्', 'U': 'न्', 'I': 'प्', 'O': 'व्', 'P': 'च्', '{': 'क्ष', '}': 'द्व',
        'A': 'ँ', 'S': 'ै', 'D': 'क्', 'F': 'ँ', 'G': 'भ', 'H': 'ी', 'J': 'श्र', 'K': 'ज्ञ', 'L': 'स्', ':': 'रू', '"': 'ष्',
        'Z': 'र्', 'X': 'ग्', 'C': 'ब्', 'V': 'आ', 'B': 'ई', 'N': 'ध', 'M': 'ऊ', '<': 'ऐ', '>': 'झ', '?': 'घ',
        '~': '़', '!': '!', '@': '/', '#': 'रु', '$': '+', '%': '%', '^': '“', '&': '”', '*': '(', '(': ')', ')': ':', '_': 'ऋ', '+': 'ऋ'
    };

    // Kruti Dev 010 direct physical mapping
    const krutiDevUnshifted = {
        'q': 'q', 'w': 'w', 'e': 'e', 'r': 'r', 't': 't', 'y': 'y', 'u': 'u', 'i': 'i', 'o': 'o', 'p': 'p', '[': '[', ']': ']',
        'a': 'a', 's': 's', 'd': 'd', 'f': 'f', 'g': 'g', 'h': 'h', 'j': 'j', 'k': 'k', 'l': 'l', ';': ';', "'": "'",
        'z': 'z', 'x': 'x', 'c': 'c', 'v': 'v', 'b': 'b', 'n': 'n', 'm': 'm', ',': ',', '.': '.', '/': '/',
        '`': '`', '1': '1', '2': '2', '3': '3', '4': '4', '5': '5', '6': '6', '7': '7', '8': '8', '9': '9', '0': '0', '-': '-', '=': '='
    };

    // InScript Mapping
    const inscriptUnshifted = {
        'q': 'ौ', 'w': 'ै', 'e': 'ा', 'r': 'ी', 't': 'ू', 'y': 'ब', 'u': 'ह', 'i': 'ग', 'o': 'द', 'p': 'ज', '[': 'ड', ']': '़',
        'a': 'ो', 's': 'े', 'd': '्', 'f': 'ि', 'g': 'ु', 'h': 'प', 'j': 'र', 'k': 'क', 'l': 'त', ';': 'च', "'": 'ट',
        'z': 'े', 'x': 'ं', 'c': 'म', 'v': 'न', 'b': 'व', 'n': 'ल', 'm': 'स', ',': ',', '.': '.', '/': 'य'
    };

    const inscriptShifted = {
        'Q': 'औ', 'W': 'ऐ', 'E': 'आ', 'R': 'ई', 'T': 'ऊ', 'Y': 'भ', 'U': 'ङ', 'I': 'घ', 'O': 'ध', 'P': 'झ', '{': 'ढ', '}': 'ञ',
        'A': 'ओ', 'S': 'ए', 'D': 'अ', 'F': 'इ', 'G': 'उ', 'H': 'फ', 'J': 'ऱ', 'K': 'ख', 'L': 'थ', ':': 'छ', '"': 'ठ',
        'Z': 'ँ', 'X': 'ः', 'C': 'ण', 'V': 'ऩ', 'B': 'ऴ', 'N': 'ळ', 'M': 'श', '<': 'ष', '>': '।', '?': 'य'
    };

    function attachOTGKeyboardHandler(targetTextarea, getLayoutMode, onKeyPressCallback) {
        if (!targetTextarea) return;

        targetTextarea.addEventListener('keydown', function (e) {
            const layout = (getLayoutMode() || 'english').toLowerCase();

            // Allow normal function keys, Ctrl combos (Ctrl+C, Ctrl+A, Ctrl+V), and navigation
            if (e.ctrlKey || e.metaKey || e.altKey) return;
            if (e.key === 'Backspace' || e.key === 'Tab' || e.key === 'Enter' || e.key.startsWith('Arrow')) {
                if (onKeyPressCallback) onKeyPressCallback(e.key, e);
                return;
            }

            if (layout === 'english') {
                if (onKeyPressCallback) onKeyPressCallback(e.key, e);
                return;
            }

            // Only map single character keystrokes for Hindi layouts
            if (e.key.length === 1) {
                e.preventDefault();
                let charToInsert = e.key;

                if (layout === 'remington-gail' || layout === 'remington') {
                    if (e.shiftKey) {
                        charToInsert = remingtonGailShifted[e.key] !== undefined ? remingtonGailShifted[e.key] : e.key;
                    } else {
                        charToInsert = remingtonGailUnshifted[e.key] !== undefined ? remingtonGailUnshifted[e.key] : e.key;
                    }
                } else if (layout === 'inscript') {
                    if (e.shiftKey) {
                        charToInsert = inscriptShifted[e.key] !== undefined ? inscriptShifted[e.key] : e.key;
                    } else {
                        charToInsert = inscriptUnshifted[e.key] !== undefined ? inscriptUnshifted[e.key] : e.key;
                    }
                } else if (layout === 'krutidev') {
                    // For Kruti Dev, font is applied via CSS fontFamily: 'Kruti Dev 010'
                    charToInsert = e.key;
                }

                // Insert into textarea at current caret position
                const start = targetTextarea.selectionStart;
                const end = targetTextarea.selectionEnd;
                const val = targetTextarea.value;
                targetTextarea.value = val.substring(0, start) + charToInsert + val.substring(end);
                targetTextarea.selectionStart = targetTextarea.selectionEnd = start + charToInsert.length;

                // Trigger input event for real-time evaluation
                targetTextarea.dispatchEvent(new Event('input', { bubbles: true }));

                if (onKeyPressCallback) onKeyPressCallback(charToInsert, e);
            }
        });
    }

    window.OTGKeyboard = {
        attach: attachOTGKeyboardHandler
    };
})(window);
