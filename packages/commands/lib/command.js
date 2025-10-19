// command 基类
const log = require('@fanpeng-cli/utils/log');
const Project = require('./project.js')
module.exports = class Command {
  name = ''
  description = ''
  options = {}
  argv = {}
  _project = null
  pkgInfo
  get project() {
    if (!this._project) {
      log.error('项目未初始化')
    }
    return this._project
  }
  set project(project) {
    this._project = project
  }

  constructor(_argv) {
    this.argv = {..._argv};
    this.pkgInfo = this.pkgFromUserAgent(process.env.npm_config_user_agent)
    // 执行器
    let runner = new Promise((resolve, reject)=>{
      let chain = Promise.resolve()
      chain = chain.then(()=>{
        this.project = new Project(this.argv.cwd)
      })
      chain = chain.then(()=>{
        return this.initialize()
      })
      chain = chain.then(()=>{
        return this.execute()
      })
      chain.then(()=>{
        resolve()
      }).catch((err)=>{
        reject(err)
      })
    })
    runner.then(()=>{
      log.info('end')
    }).catch((err)=>{
      log.error('end with error',err)
    })
  }

  initialize() {
    throw log.error('initialize 方法未实现')
  }

  // 命令执行入口
  execute() {
    throw log.error('execute 方法未实现')
  }

  pkgFromUserAgent(userAgent) {
    if(!userAgent) return undefined
    const pkgSpec = userAgent.split(' ')[0]
    const pkgSpecArr = pkgSpec.split('/')[1]
    return {
      name: pkgSpecArr[0],
      version: pkgSpecArr[1],
    }
  }
}
