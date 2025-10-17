const path = require('path')
const fs = require('fs')
module.exports = class Project {
  rootPath = ''
  /**
   * 
   * @param {*} cwd 当前工作目录
   */
  constructor(cwd) {
    this.rootPath = cwd || process.cwd()
  }
  /**
   * 查找项目配置文件
   */
  findConfigFile() {
    const configFile = path.resolve(this.rootPath, 'fanpeng.config.js')
    if (fs.existsSync(configFile)) {
      return configFile
    }
    return null
  }
}