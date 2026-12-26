参考实现，若实际实现优于原计划时可偏移，但禁止偏离 `spec.md` 硬规范。即时勾选进度，x 完成、~ 存在偏移（附原因）。新增任务用 +，取消任务用 -（附原因）。

## 1. 项目骨架与 CLI
- [x] 1.1 使用 pnpm 初始化 Node 项目元数据、Commander 依赖、包名与可执行 bin
- [x] 1.2+ 使用 Rolldown 打包 Node CLI 为带 shebang 的 dist/cli.js；以 pack 安装验证 package bin 链接
- [x] 1.2 实现 CliParser：enc/dec、密钥参数重复规则、输入源互斥、文件/stdout 输出
- [x] 1.3 实现 utils 与 constants，定义错误和 Warning 通道

## 2. 配置与密码核心
- [x] 2.1 实现 ConfigLoader：用户目录默认配置、严格校验、CLI 覆盖优先级
- [x] 2.2 实现 FSCGrid：有效 alphabet、密钥方阵、配对坐标变换
- [x] 2.3 实现 FSCEncoder/FSCDecoder：非字母位置保真、大小写、奇数 filler
- [x] 2.4 增加覆盖成功/失败场景的自动化测试，并执行测试与类型检查

## 3. 文档与发布
- [x] 3.1 编写 README：安装、示例、配置、经典密码安全警告
- [x] 3.2 配置 GitHub Actions v* tag 校验、构建与 npm 发布
- [ ] 3.3 由用户在 GitHub 仓库添加 NODE_AUTH_TOKEN secret，并确认 npm scope 发布权限（未提供凭据，不能代配置或验证）
- [x] 3.4 本地审阅 diff、跑完整验证，提交并推送至已创建公开仓库
- [ ] 3.5 创建版本 tag，观察 Actions 发布结果并验证 npm 包可安装