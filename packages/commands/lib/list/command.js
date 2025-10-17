const command = {
  command: 'list',
  aliases: ['ls'],
  describe: '列出所有项目',
  builder(yargs) {
    return yargs
  },
  handler(argv) {
    require('.').factory(argv);
  }
}
module.exports = command