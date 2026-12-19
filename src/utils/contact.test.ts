import test from 'node:test';
import assert from 'node:assert/strict';
import { buildMailtoUrl, validateInquiry } from './contact';

test('validateInquiry accepts complete valid inquiry', () => {
  const result = validateInquiry({
    name: 'Alex',
    email: 'alex@example.com',
    message: 'Need a brand kit and logo.',
  });
  assert.deepEqual(result, { valid: true });
});

test('validateInquiry rejects empty name, invalid email, and blank message', () => {
  assert.equal(
    validateInquiry({ name: '   ', email: 'alex@example.com', message: 'Hi' }).valid,
    false
  );
  assert.equal(
    validateInquiry({ name: 'Alex', email: 'not-an-email', message: 'Hi' }).valid,
    false
  );
  assert.equal(
    validateInquiry({ name: 'Alex', email: 'alex@example.com', message: '  ' }).valid,
    false
  );
});

test('buildMailtoUrl encodes subject and body accurately', () => {
  const url = buildMailtoUrl('sarzilkhan149@gmail.com', {
    name: 'Alex Ray',
    email: 'alex@example.com',
    message: 'Hello & welcome!',
  });

  assert.equal(
    url,
    'mailto:sarzilkhan149@gmail.com?subject=Project%20inquiry%20from%20Alex%20Ray&body=Hello%20%26%20welcome!%0A%0AFrom%3A%20Alex%20Ray%20(alex%40example.com)'
  );
});
