const command = {
  command: 'git',
  describe: 'git 相关操作',
  builder(yargs) {
    return yargs
      .option('commit', {
        type: 'boolean',
        description: '执行 git commit',
        default: false,
      })
  },
  handler(argv) {
    require('.').factory(argv);
  }
}
module.exports = command