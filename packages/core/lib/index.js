const fanpengCli = require('./cli')
const pkg = require('../package.json')
module.exports = function main(argv) {
  const context = {
    fanpengCliVersion: pkg.version,
  }
  return fanpengCli()
    .parse(argv, context)
}
