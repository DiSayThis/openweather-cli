import test from 'node:test';
import assert from 'node:assert/strict';

import { getIcon } from '../services/api.service.js';

test('getIcon maps OpenWeather icon groups to display icons', () => {
	assert.equal(getIcon('01d'), '☀️');
	assert.equal(getIcon('10n'), '🌦️');
	assert.equal(getIcon('13d'), '❄️');
});
