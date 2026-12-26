把可自动验证的 Scenario 落成测试，放进项目既有的测试框架与目录；无法自动化的记录验证方式，默认不新增测试框架。

# Delta Spec

## ADDED Requirements

### Requirement: CLI 提供四方密码编码与解码命令
程序 MUST 提供 Commander CLI 的 enc 与 dec 子命令。每个命令 MUST 接受 --key1 与 --key2，或恰好两个 -k/--key；重复 key 按输入顺序绑定 key1、key2。输入至少指定 -i/--in 或 --in-file；同时指定时向 stderr 输出 Warning 并优先使用 -i/--in。输出指定 -o/--out 时创建或覆盖目标文件，否则写 stdout；诊断信息写 stderr。项目使用 pnpm 管理依赖和脚本。

#### Scenario: 分别传入两个命名密钥
- WHEN 执行 enc 或 dec 并传 --key1 A --key2 B 及一个合法输入源
- THEN 两把密钥按名称生效并产生对应结果
#### Scenario: 重复短/长 key 参数
- WHEN 传入两次 -k/--key（允许长短形式混用）
- THEN 首个值为 key1，第二个值为 key2；少于或多于两个时返回非零状态并说明用法
#### Scenario: 输入源互斥与必需
- WHEN 同时提供 -i/--in 与 --in-file
- THEN CLI 向 stderr 发 Warning 并仅使用 -i/--in；WHEN 都未提供 THEN CLI 向 stderr 发 Warning 并仅使用 --in
#### Scenario: stdout 与文件输出
- WHEN 未指定 -o/--out
- THEN 结果仅写 stdout；WHEN 指定时创建父目录不作隐式承诺，文件不存在则创建、存在则覆盖，结果不重复写 stdout

### Requirement: 配置加载与确定性覆盖
程序 MUST 从 ~/.config/four-square-cipher-cli/config.json 加载 alphabet、alphabet-rule、filler 配置；配置不存在时创建父目录和默认配置。默认 alphabet 为空、alphabet-rule 为 enum 值 merge:OQ、filler 为 X。alphabet-rule 的允许值为 merge:OQ 与 merge:IJ，分别表示合并 O/Q 与 I/J；配置文件与 --alphabet-rule 均 MUST 使用其中一个精确值。配置可由 --alphabet、--alphabet-rule、--filler 覆盖。CLI 参数优先于配置；配置/参数解析后若有效 alphabet 非空则优先采用 alphabet 并忽略 alphabet-rule，否则采用 alphabet-rule。alphabet 去重后 MUST 恰好覆盖 25 个大写英文字母；无效值报错，不得静默修补。
#### Scenario: 首次运行创建默认配置
- WHEN 默认配置文件不存在且执行任一有效命令
- THEN 创建默认配置，默认 alphabet-rule 为 merge:OQ，填充字母为 X
#### Scenario: CLI 覆盖配置及 alphabet 优先规则
- WHEN 配置和 CLI 同时给出设置
- THEN CLI 值覆盖对应配置；最终 alphabet 非空时完全取代 alphabet-rule
#### Scenario: 自定义 alphabet 校验
- WHEN alphabet 去重后恰好含 25 个大写 A-Z 字母（缺失的一个字母即合并字母）
- THEN 用该集合生成四个矩阵且不执行 O/Q 默认合并；WHEN 集合不满足要求 THEN 报错
#### Scenario: 无效规则或填充符
- WHEN alphabet 为空且 alphabet-rule 不属于 merge:OQ / merge:IJ，或 filler 不是有效字母表中的单个字母
- THEN 报错并返回非零状态

### Requirement: 四方矩阵编码解码与文本保真
FSCEncoder 与 FSCDecoder MUST 统一调用 FSCGrid 的矩阵构建/坐标计算；使用两个固定基准 5×5 方阵、两个分别由 key1/key2 构建的密钥方阵。密钥只保留 A-Z；遇非英文字母时向 stderr 发 Warning 后忽略；按有效 alphabet 去重密钥并追加剩余字母。非字母字符不参与分组且在输出中保留原位；输入字母按顺序配对。加密字母数为奇数时在文本末尾追加一个配置的 filler 后再配对；解密不自动剥除 filler。加密/解密结果字母大小写 MUST 与其对应输入字母位置保持一致，填充字母大写。
#### Scenario: 双字母坐标变换往返
- WHEN 对两个有效字母编码并解码
- THEN 解码结果等于规范化后的原字母对
#### Scenario: 非字母原位保留
- WHEN 输入含空格、标点、数字或 Unicode 非字母
- THEN 它们不参与配对且按原序原位出现在输出中
#### Scenario: 奇数长度填充
- WHEN 编码输入含奇数个有效字母
- THEN 末尾补配置 filler 再编码；解码输出保留对应 filler，不猜测并删除
#### Scenario: 密钥告警与规范化
- WHEN 密钥混有英文字母和非字母字符
- THEN 只用英文字母构造 key square，stderr 发 Warning，编码/解码继续

### Requirement: npm 包和 tag 发布
仓库 MUST 包含可安装的 CLI bin 声明及 GitHub Actions workflow；push 符合 v* 的 tag 时执行检查/测试、构建并发布 @woisol-g/four-square-cipher-cli 到 npm。workflow MUST 通过 NODE_AUTH_TOKEN 认证且不得提交 token。
#### Scenario: tag 触发发布
- WHEN 推送 v* tag 且仓库配置 NODE_AUTH_TOKEN
- THEN workflow 执行验证并发布对应 npm 包
#### Scenario: 无凭据或验证失败
- WHEN token 缺失或检查失败
- THEN 发布失败且不泄露凭据

## MODIFIED Requirements
无（新建项目）。

## REMOVED Requirements
无。

## RENAMED Requirements
无。