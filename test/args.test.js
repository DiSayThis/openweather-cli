import test from 'node:test';
import assert from 'node:assert/strict';

import { getArgs } from '../helpers/args.js';

test('getArgs parses option values and boolean flags', () => {
	assert.deepEqual(getArgs(['node', 'weather.js', '-s', 'Moscow', '-h']), {
		s: 'Moscow',
		h: true,
	});
});

test('getArgs ignores positional arguments', () => {
	assert.deepEqual(getArgs(['node', 'weather.js', 'Moscow']), {});
});
