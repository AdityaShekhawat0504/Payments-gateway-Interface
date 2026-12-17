// Run with: node --test
const test = require('node:test');
const assert = require('node:assert/strict');
const { PaymentFormValidator, DECLINE_TEST_NUMBER } = require('../script.js');

// The constructor wires DOM listeners; for unit tests we only need the methods.
const v = Object.create(PaymentFormValidator.prototype);
v.getCleanValue = () => '';

function mmYY(date) {
    const mm = String(date.getMonth() + 1).padStart(2, '0');
    return `${mm}/${String(date.getFullYear()).slice(2)}`;
}

test('Luhn accepts valid test numbers and rejects a changed digit', () => {
    assert.equal(v.validateCardNumber('4111 1111 1111 1111'), '');
    assert.equal(v.validateCardNumber('5555 5555 5555 4444'), '');
    assert.equal(v.validateCardNumber('3782 822463 10005'), '');
    assert.match(v.validateCardNumber('4111 1111 1111 1112'), /Luhn/);
    assert.match(v.validateCardNumber('4111'), /13-19/);
});

test('card type detection', () => {
    assert.equal(v.getCardType('4111111111111111'), 'Visa');
    assert.equal(v.getCardType('5555555555554444'), 'Mastercard');
    assert.equal(v.getCardType('378282246310005'), 'American Express');
    assert.equal(v.getCardType('6011111111111117'), 'Discover');
    assert.equal(v.getCardType('3530111333300000'), 'JCB');
});

test('a card expiring this month is still valid', () => {
    assert.equal(v.validateExpiry(mmYY(new Date())), '');
});

test('a card that expired last month is rejected', () => {
    const d = new Date();
    d.setDate(1);
    d.setMonth(d.getMonth() - 1);
    assert.match(v.validateExpiry(mmYY(d)), /expired/);
});

test('expiry format and month range', () => {
    assert.match(v.validateExpiry('1/30'), /MM\/YY/);
    assert.match(v.validateExpiry('13/30'), /month/);
});

test('CVV length depends on card type', () => {
    assert.equal(v.validateCvv('123'), '');
    assert.match(v.validateCvv('1234'), /3 digits/);
    const amex = Object.create(v);
    amex.getCleanValue = () => '378282246310005';
    assert.equal(amex.validateCvv('1234'), '');
    assert.match(amex.validateCvv('123'), /4 digits/);
});

test('names allow accents, hyphens and apostrophes', () => {
    assert.equal(v.validateName('José Müller-O\'Neil'), '');
    assert.match(v.validateName('R2D2'), /Invalid/);
});

test('amount must be positive with at most 2 decimals', () => {
    assert.equal(v.validateAmount(10.5), '');
    assert.match(v.validateAmount(0), /greater than 0/);
    assert.match(v.validateAmount(1.005), /2 decimal/);
});

test('decline test number is a valid card, so it reaches the decline path', () => {
    assert.equal(v.validateCardNumber(DECLINE_TEST_NUMBER), '');
});
