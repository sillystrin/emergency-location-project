export const ALPHABET = '2346789ABCDEFGHJKLMNPQRTUVWXYZ';
const BASE = ALPHABET.length;

export function encodeValue(value: number, maxVal: number, length: number): string {
    const maxInt = Math.pow(BASE, length) - 1;
    let num = Math.round((value / maxVal) * maxInt);
    let str = '';
    for (let i = 0; i < length; i++) {
        str = ALPHABET[num % BASE] + str;
        num = Math.floor(num / BASE);
    }
    return str;
}

export function decodeValue(str: string, maxVal: number, length: number): number {
    let num = 0;
    for (let i = 0; i < length; i++) {
        num = num * BASE + ALPHABET.indexOf(str[i]);
    }
    const maxInt = Math.pow(BASE, length) - 1;
    return (num / maxInt) * maxVal;
}

export function encodeLatLng(lat: number, lng: number): string {
    const latStr = encodeValue(lat + 90, 180, 4);
    const lngStr = encodeValue(lng + 180, 360, 4);
    return `${latStr}-${lngStr}`;
}

export function decodeLatLng(code: string): { lat: number, lng: number } | null {
    const cleanCode = code.replace(/[^2346789ABCDEFGHJKLMNPQRTUVWXYZ]/gi, '').toUpperCase();
    if (cleanCode.length !== 8) return null;
    const latStr = cleanCode.substring(0, 4);
    const lngStr = cleanCode.substring(4, 8);
    const lat = decodeValue(latStr, 180, 4) - 90;
    const lng = decodeValue(lngStr, 360, 4) - 180;
    return { lat, lng };
}

export function fixTypos(code: string): string {
    const typoMap: Record<string, string> = {
        '0': 'Q',
        'O': 'Q',
        '1': 'L',
        'I': 'L',
        'S': 'Z',
        '5': '6'
    };
    return code.toUpperCase().split('').map(c => typoMap[c] || c).join('');
}

export function speakCode(code: string) {
    if ('speechSynthesis' in window) {
        const phoneticMap: Record<string, string> = {
            'A': 'A as in Alpha',
            'B': 'B as in Bravo',
            'C': 'C as in Charlie',
            'D': 'D as in Delta',
            'E': 'E as in Echo',
            'F': 'F as in Foxtrot',
            'G': 'G as in Golf',
            'H': 'H as in Hotel',
            'I': 'I as in India',
            'J': 'J as in Juliet',
            'K': 'K as in Kilo',
            'L': 'L as in Lima',
            'M': 'M as in Mike',
            'N': 'N as in November',
            'O': 'O as in Oscar',
            'P': 'P as in Papa',
            'Q': 'Q as in Quebec',
            'R': 'R as in Romeo',
            'S': 'S as in Sierra',
            'T': 'T as in Tango',
            'U': 'U as in Uniform',
            'V': 'V as in Victor',
            'W': 'W as in Whiskey',
            'X': 'X as in X-ray',
            'Y': 'Y as in Yankee',
            'Z': 'Z as in Zulu'
        };

        const text = code.split('').map(c => {
            if (c === '-') return 'dash';
            if (phoneticMap[c.toUpperCase()]) return phoneticMap[c.toUpperCase()];
            return c;
        }).join('. ');
        
        const utterance = new SpeechSynthesisUtterance(text);
        utterance.rate = 0.6; // Slower rate
        window.speechSynthesis.speak(utterance);
    }
}
