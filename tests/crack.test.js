import { describe, it, expect } from 'vitest';
import { crackChance, rollCrack } from '../src/core/crack.js';

describe('crackChance', () => {
    it('is (damage / structure) * factor', () => {
        expect(crackChance(100, 400, 0.25)).toBeCloseTo(0.0625);
    });

    it('is 0 with no accumulated damage', () => {
        expect(crackChance(0, 400, 0.25)).toBe(0);
    });

    it('never goes above 1', () => {
        expect(crackChance(10000, 100, 0.25)).toBe(1);
    });

    it('never goes below 0', () => {
        expect(crackChance(-50, 100, 0.25)).toBe(0);
    });

    it('is a sure crack when there is no structure left', () => {
        expect(crackChance(10, 0, 0.25)).toBe(1);
    });
});

describe('rollCrack', () => {
    it('cracks when the roll is under the chance', () => {
        expect(rollCrack(0.25, () => 0.2)).toBe(true);
    });

    it('does not crack when the roll is over the chance', () => {
        expect(rollCrack(0.25, () => 0.3)).toBe(false);
    });

    it('never cracks at chance 0, even on the lowest roll', () => {
        expect(rollCrack(0, () => 0)).toBe(false);
    });

    it('always cracks at chance 1, even on the highest roll', () => {
        expect(rollCrack(1, () => 0.999999)).toBe(true);
    });
});
