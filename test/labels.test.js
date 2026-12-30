'use strict'

const test = require('node:test')
const assert = require('node:assert')
const { summarise } = require('../src/labels')

test('counts and sorts orders', () => {
  assert.deepStrictEqual(summarise([{ name: 'washer' }, { name: 'bolt' }, { name: 'washer' }]), ['1 x bolt', '2 x washer'])
})

test('no orders gives no lines', () => {
  assert.deepStrictEqual(summarise([]), [])
})
