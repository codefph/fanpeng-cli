// 创建yargs并设置全局参数
const yargs = require('yargs')
const npmlog = require('npmlog')
module.exports = function fanpengCli() {
  const cli = yargs()
  return globalOptions(cli)
    .usage('Usage: $0 <command> [options]')
    .demandCommand(1, '请指定一个命令。 使用 $0 --help 查看所有命令。')
    .recommendCommands()
    .strict()
    .fail((msg, err) => {
      const actual = err || new Error(msg)
      npmlog.error(msg)
      if (err) {
        npmlog.error(err)
      }
      cli.exit(actual.exitCode > 0 ? actual.exitCode : 1, actual)
    })
    .option('debug', {
      type: 'boolean',
      description: '开启调试模式',
      default: false,
    })
}
function globalOptions(cli) {
  const opts = {
    debug: {
      type: 'boolean',
      description: '开启调试模式',
      default: false,
    },
  }
  const globalKeys = Object.keys(opts)
  return cli.options(opts).group(globalKeys, '全局参数:')
}
