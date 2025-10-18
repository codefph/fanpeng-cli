'use strict';

const fanpengCli = require('..');
const assert = require('assert').strict;

assert.strictEqual(fanpengCli(), 'Hello from fanpengCli');
console.info('fanpengCli tests passed');
