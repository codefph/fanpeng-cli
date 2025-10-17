const fanpengCli = require('./cli')
const ListCommand = require('@fanpeng-cli/commands/lib/list/command')
const InitCommand = require('@fanpeng-cli/commands/lib/init/command')

const pkg = require('../package.json')
module.exports = function main(argv) {
  const context = {
    fanpengCliVersion: pkg.version,
  }
  return fanpengCli(argv)
    .command(ListCommand)
    .command(InitCommand)
    .parse(argv, context)
}
