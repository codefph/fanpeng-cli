#!/usr/bin/env node
const importLocal = require('import-local')
if (importLocal(__filename)) {
  console.log('使用本地安装的 fanpeng-cli')
}else{
  require('@fanpeng-cli/core')(process.argv.slice(2))
}
