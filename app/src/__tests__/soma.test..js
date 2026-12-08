import { soma } from '../index.js';

describe('Função soma()', () => {
    
    test('soma dois numerops inteiros.', () => {
        expect(soma(3,4)).toBe(7);
    })
    
    test('soma dois números inteiros', () => {
        const resultado = soma('10','25');
        expect(resultado).toBe(35);
        expect(typeof resultado).toBe('number');
    });
});