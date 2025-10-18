const log = require('@fanpeng-cli/utils/log')
const Command = require('../command')
function factory(argv) {
  return new ListCommand(argv)
}
// list command 具体实现
class ListCommand extends Command {
  // 命令初始化
  initialize() {
    
  }

  // 命令执行入口
  execute() {
    console.log('list command execute')
  }
}

module.exports = {
  factory,
  ListCommand,
}