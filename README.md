## fanpeng-cli 前端脚手架
### monorepo 模式说明
- 使用lerna+pnpm workspace进行包管理
- lerna 只负责管理 packahes
- lerna 创建包`lerna create <name>`，版本管理`lerna version`，发布`lerna publish`
- 在lerna.json中配置配置主版本
- pnpm workspace 负责包的安装`pnpm install`，依赖管理
- pnpm --filter <name> 负责指定包的安装，依赖管理
- 发布主包时，使用 `pnpm publish`
- 发布packages包时，使用 `lerna publish`

### 项目说明
- 入口文件 `bin/index.js`
- 使用 `yargs` 库进行脚手架打搭建
- 核心包 `@fanpeng-cli/core`
- 命令包 `@fanpeng-cli/command`
- 工具包 `@fanpeng-cli/utils`
- 使用 `pnpm commit` 进行约定式提交，`git add .` `pnpm commit` `git push`
- 使用 `@calck/prompts` 进行交互式命令行交互
- 使用 `cross-spawn` 进行命令行执行
