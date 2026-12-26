# Context

## 相关代码
- 当前工作目录没有既有项目文件或代码入口；不存在需要续接的既有调用链。
- 目标公开仓库：[Woisol/four-square-cipher-cli](https://github.com/Woisol/four-square-cipher-cli) 已创建，当前为空；实现需在该仓库工作树建立。
- 计划调用链：bin 入口 → CliParser（Commander 参数与子命令）→ ConfigLoader（用户配置 + CLI 覆盖/校验）→ FSCEncoder/FSCDecoder → FSCGrid（四方矩阵组装与坐标转换）→ utils（输入字符位置、字母规范化、错误/警告）→ stdout 或文件。
- 计划配置文件：~/.config/four-square-cipher-cli/config.json；无文件时创建默认配置。
- 计划发布链：GitHub Actions 对 v* tag 执行测试、构建、npm 发布；npm 包名 @woisol-g/four-square-cipher-cli，认证使用仓库 NODE_AUTH_TOKEN secret。

## 既有行为
- 尚无实现、README、测试框架或 package.json；需求定义新项目的完整初始行为。
- 四方密码使用四个 5×5 方阵：两个固定基准方阵和两个密钥方阵；编码/解码按成对字母的矩形坐标替换。
- alphabet-rule 使用 enum merge:OQ 或 merge:IJ，分别合并 O/Q、I/J；默认有效字母表为 ABCDEFGHIJKLMNOPRSTUVWXYZ（省略 Q）。自定义 alphabet 非空时直接定义有效 25 字母集合，完全覆盖 merge rule。

## 约束
- CLI 使用 Commander，提供 enc、dec 两个子命令；支持 --key1、--key2，或重复两次 -k/--key（按输入顺序作为 key1、key2）。
- 输入通过 -i/--in 字符串或 --in-file 文件指定；同时提供时 warning 并优先 --in。输出 -o/--out 文件或 stdout。项目使用 pnpm。
- 非字母在输入中原位保留，不参与字母分组；字母按文本顺序配对。
- 密钥只接受英文字母；非法字符发 Warning 后忽略。
- 可自动验证场景进入项目已有测试设施；无既有测试设施时采用 Node 内置测试能力，不引入测试框架。
- 发布工作流不包含 token；用户自行在 GitHub Actions secrets 配置 NODE_AUTH_TOKEN。