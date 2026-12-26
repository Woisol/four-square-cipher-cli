# Design

## Goals / Non-Goals
### Goals
- 提供可安装、可测试的 enc/dec 命令行工具。
- 以 FSCGrid 统一矩阵规则，分离参数、配置、编码和解码职责。
- 用 tag 驱动 npm 发布到指定 scope。
### Non-Goals
- 不提供环境变量配置入口（发布 workflow 所需 NODE_AUTH_TOKEN 是唯一发布凭据例外）。
- 不自动猜测或删除解密结果中的填充字母。
- 不在本规划阶段实现代码或推送初始代码。

## Decisions
- **公开仓库为 Woisol/four-square-cipher-cli**：用户要求一步到位创建；仓库已成功创建且为空。
- **使用 Commander 并按 CliParser / ConfigLoader / FSCEncoder / FSCDecoder / FSCGrid 拆分**：用户点名 Commander 和职责拆分；Grid 负责矩阵生成与配对坐标变换，编解码器只处理方向差异。
- **配置固定放用户配置目录**：使用 ~/.config/four-square-cipher-cli/config.json；符合用户明确选择，避免依赖执行目录。
- **配置优先级为 CLI 覆盖配置，非空 alphabet 优先于 alphabet-rule**：满足“传参覆盖配置”及自定义 alphabet 覆盖合并规则的要求。
- **alphabet-rule 使用 enum merge:OQ / merge:IJ，默认 merge:OQ；默认 filler X**：用显式 enum 避免规则字符串歧义；O/Q 合并已确认，I/J 作为另一种允许的合并选项；奇数尾字符需固定填充且允许配置，选 X 为稳定常见默认值。
- **非字母保留位置、密钥非法字符告警忽略**：用户明确确认，错误报告走 stderr 以免污染 stdout。
- **输出字母沿对应输入位置保持大小写，额外填充输出大写**：降低 CLI 对原文格式的破坏；cipher 字母运算采用有效字母表大写形式。
- **v* tag 触发 npm publish，认证用 NODE_AUTH_TOKEN**：用户明确要求；workflow 不携带凭据。

## Risks / Trade-offs
- 四方密码并非现代安全加密；README 必须注明仅用于古典密码演示，不可保护敏感数据。
- 自定义 25 字母表省略任意一字母；解密只能还原有效字母表中的符号，不能反推被合并字符。
- 非字母原位保留且按字母流配对，需要通过 punctuation 穿插测试确保字符索引映射正确。
- 奇数填充无法可靠自动剥离；保持填充是无损、无猜测的设计，但解密结果可能多出 filler。
- GitHub 仓库已创建但没有初始提交；后续实施需本地初始化、配置远程并推送。npm 发布还需要用户添加 NODE_AUTH_TOKEN secret 与确认 package scope 权限。
- 用户配置文件写入权限或损坏可能阻止首次运行；需给出明确错误并保留原文件，不要静默覆盖损坏配置。