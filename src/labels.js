'use strict'

const _ = require('lodash')

const label = _.template('<%= count %> x <%= name %>')

/** One line per product name, with how often it was ordered, sorted by name. */
function summarise(orders) {
  return _.chain(orders)
    .countBy('name')
    .toPairs()
    .sortBy(0)
    .map(([name, count]) => label({ name, count }))
    .value()
}

module.exports = { summarise }
