const log = require('@fanpeng-cli/utils/log')
const spawn = require('cross-spawn')
const Command = require('../command')
function factory(argv) {
  return new GitCommand(argv)
}
// git command 具体实现
class GitCommand extends Command {

  checkGitStatus() {
    // 检查 git 状态
    const result = spawn.sync('git', ['status', '--porcelain'])
    if (result.status !== 0) {
      log.error('git 状态异常')
    }
  }

  commit() {
    this.checkGitStatus();
    // 执行 git commit
    const result = spawn.sync('git', ['commit', '-m', 'feat: init project'])
    if (result.status !== 0) {
      log.error('git commit 失败')
    }
    console.log(result)
  }

  // 命令初始化
  initialize() {
    console.log(this.argv)
    // 
  }

  // 命令执行入口
  execute() {
    // 执行commit
    if (this.argv.commit) {
      this.commit()
    }
  }
}

module.exports = {
  factory,
  GitCommand,
}