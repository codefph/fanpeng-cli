const log = require('@fanpeng-cli/utils/log')
const prompts = require('@clack/prompts')
const spawn = require('cross-spawn')
const Command = require('../command')
function factory(argv) {
  return new InitCommand(argv)  
}
// init command 具体实现
class InitCommand extends Command {

  FRAMEWORKS = [
    { 
      value: 'vue', label: 'Vue'
    },
    { 
      value: 'svelte', label: 'Svelte'
    },
  ]

  // 命令初始化
  initialize() {
    this.defaultTargetDir = 'fanpeng-project'
  }

  cancel() {
    prompts.cancel('操作已取消')
  }

  // 命令执行入口
  async execute() {

    this.projectName = await prompts.text({
      message: '请输入项目名称：',
      defaultValue: this.defaultTargetDir,
      placeholder: this.defaultTargetDir,
      validate: (value) => {
        return value.length === 0 || this.formatTargetDir(value).length > 0 ? undefined : '无效项目名'
      },
    })
    if (prompts.isCancel(this.projectName)) return this.cancel()

    this.projectType = await prompts.select({    
      message: '请选择项目类型',
      options: this.FRAMEWORKS.map((item) => ({
        value: item.value,
        label: item.label,
        hint: this.getFullCommand(item.value)
      })),
    });
    if (prompts.isCancel(this.projectType)) return this.cancel();

    this.run(this.getFullCommand(this.projectType).split(' '), {
      stdio: 'inherit',
    });

  }

  getFullCommand(frameworks) {
    const pkgManager = this.pkgInfo?.name || 'npm'
    return `${pkgManager} create ${frameworks}@latest`
  }

  formatTargetDir(targetDir) {
    return targetDir.trim().replace(/\/+$/g, '')
  }

  // 执行相关命令
  run([command, ...args], options) {
    const { status , error} = spawn.sync(command, args, options)
    if(status !== null && status > 0) {
      process.exit(status)
    }
    if(error){
      log.error(`命令执行失败 ${command} ${args.join(' ')}`)
      log.error(error)
      process.exit(1)
    }
  }
}

module.exports = {
  factory,
  InitCommand,
}