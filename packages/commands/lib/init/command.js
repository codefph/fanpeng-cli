const command = {
  command: 'init',
  describe: '初始化项目',
  builder(yargs) {
    return yargs
  },
  handler(argv) {
    require('.').factory(argv);
  }
}
module.exports = command