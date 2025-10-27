const command = {
  command: 'git',
  describe: 'git 相关操作',
  builder(yargs) {
    return yargs
      .option('force', {
        type: 'boolean',
        description: '执行 git add, git commit, git push 操作。并且没有二次确认',
        default: false,
      })
      .option('merge', {
        type: 'boolean',
        description: '执行 git merge --no-ff 操作',
        default: false,
      })
  },
  handler(argv) {
    require('.').factory(argv);
  }
}
module.exports = command