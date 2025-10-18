const fanpengCli = require('./cli')
const ListCommand = require('@fanpeng-cli/commands/lib/list/command')
const InitCommand = require('@fanpeng-cli/commands/lib/init/command')
const GitCommand = require('@fanpeng-cli/commands/lib/git/command')

const pkg = require('../package.json')
module.exports = function main(argv) {
  const context = {
    fanpengCliVersion: pkg.version,
  }
  return fanpengCli(argv)
    .version(pkg.version)
    .command(ListCommand)
    .command(InitCommand)
    .command(GitCommand)
    .parse(argv, context)
}
