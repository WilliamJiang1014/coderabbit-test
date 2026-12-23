import { strict as assert } from 'node:assert';
import { isValidUsername } from '../src/utils/validator';

assert.equal(isValidUsername('ab'), false);
assert.equal(isValidUsername('a_b'), true);
assert.equal(isValidUsername('a b'), false);
