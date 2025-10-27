const log = require('@fanpeng-cli/utils/log')
const spawn = require('cross-spawn')
const Command = require('../command')
const prompts = require('@clack/prompts')
function factory(argv) {
  return new GitCommand(argv)
}
// git command 具体实现
class GitCommand extends Command {

  // 判断当前目录是否初始化git
  async isGitRepo() {
    let status = spawn.sync('git', ['rev-parse', '--is-inside-work-tree'], { stdio: 'ignore' }).status
    if(status !== 0){
      let isInit = await prompts.confirm({
        message: '当前目录不是 git 仓库，是否初始化 git 仓库？',
        initialValue: true,
      })
      if(!isInit || prompts.isCancel(isInit)) return process.exit(0)
      spawn.sync('git', ['init'], { stdio: 'ignore' })
    }
    return true
  }

  // 检查当前目录是否初始化git
  async checkGitStatus() {
    await this.isGitRepo()    
  }

  add(){
    return new Promise(async (resolve, reject) => {
       let isAdd = this.argv.force ? true : await prompts.confirm({
        message: '是否执行 git add (git add .) 操作？',
        initialValue: true,
      })
      if(prompts.isCancel(isAdd)) return process.exit(0)
      if(!isAdd) return resolve(0)
      this.loading = prompts.spinner()
      this.loading.start('正在执行 git add 操作')
      spawn('git', ['add', '.'],{ stdio: 'pipe' }).on('close', (code) => {
        this.loading.stop()
        log.info('add 执行结束')
        resolve(code)
      })
    })
  }

  commit() {
    return new Promise(async (resolve, reject) => {
      let isCommit = this.argv.force ? true : await prompts.confirm({
        message: '是否执行 git commit 操作？',
        initialValue: true,
      })
      if(prompts.isCancel(isCommit)) return process.exit(0)
      if(!isCommit) return resolve(0)
      log.notice('commit 之前，请确保将需要 commit 的文件添加暂存区(git add .)')
      spawn(`${this.pkgInfo?.name || 'npx'}`, ['cz-zh-cn'],{ stdio: 'inherit' }).on('close', (code) => {
        log.info('commit 执行结束')
        resolve(code)
      })
    })
  }

  push() {
    return new Promise(async (resolve, reject) => {
      let isPush = this.argv.force ? true : await prompts.confirm({
        message: '是否执行 git push 操作？',
        initialValue: true,
      })
      if(prompts.isCancel(isPush)) return process.exit(0)
      if(!isPush) return resolve(0)
      this.loading = prompts.spinner()
      this.loading.start('正在执行 git push 操作')
      spawn('git', ['push'],{ stdio: 'pipe' }).on('close', (code) => {
        this.loading.stop()
        log.info('push 执行结束')
        resolve(code)
      })
    })
  }

  // 命令初始化
  async initialize() {
    await this.checkGitStatus()
  }

  // 命令执行入口
  async execute() {
    // 执行commit
    try {
      if(this.argv.merge){
        spawn.sync('git', ['merge', '--no-ff'], { stdio: 'ignore' })
      }

      await this.add()
      await this.commit()
      await this.push()
    } catch (error) {
      log.error(error)
    }
  }
}

module.exports = {
  factory,
  GitCommand,
}