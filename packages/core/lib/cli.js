// 创建yargs并设置全局参数
const yargs = require('yargs')
const fs = require('fs')
const log = require('@fanpeng-cli/utils/log')
// cli 入口函数
module.exports = function fanpengCli(argv) {
  const cli = yargs(argv)
  try{
    checkRootUser()
    checkUserHome()
    checkInputArgs(cli)
  } catch (err) { 
    cli.exit(1, err)
  }
  log.verbose('cli argv: %o', cli.argv)

  // 设置全局参数
  return globalOptions(cli)
    .scriptName('fanpeng-cli')
    .usage('Usage: $0 <command> [options]')
    .demandCommand(1, '请指定一个命令。 使用 $0 --help 查看所有命令。')
    .recommendCommands()
    .strict()
    .fail((msg, err) => {
      const actual = err || new Error(msg)
      log.error(msg)
      if (err) {
        log.error(err)
      }
      cli.exit(actual.exitCode > 0 ? actual.exitCode : 1, actual)
    })
    .alias('h', 'help')
    .alias('v', 'version')
    .help()
}
function globalOptions(cli) {
  const opts = {
    debug: {
      type: 'boolean',
      description: '开启调试模式',
      default: false,
      hidden: true,
    },
  }
  const globalKeys = Object.keys(opts)
  return cli.options(opts).group(globalKeys, '全局参数:')
}
// 检查是否为root用户
function checkRootUser() {
  const rootCheck = require('root-check').default
  rootCheck()
}
// 检查用户主目录
function checkUserHome() {
  const userHome = require('user-home')
  if (!userHome || !fs.existsSync(userHome)) {
    throw log.error('请设置用户主目录')
  }
}
// 入参检查
function checkInputArgs(cli) {
  const argv = cli.argv
  if(argv.debug) {
    log.level = 'verbose'
  } else {
    log.level = 'info'
  }
}
