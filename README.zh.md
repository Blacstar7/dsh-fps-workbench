# Four-pointed star（FPS）

[English](https://github.com/Blacstar7/dsh-fps-workbench/blob/main/README.md) · [安装](#安装) · [使用指南](https://github.com/Blacstar7/dsh-fps-workbench/blob/main/locale/detail.zh.md) · [更新日志](https://github.com/Blacstar7/dsh-fps-workbench/blob/main/CHANGELOG.md) · [插件市场](https://awesome-dsh-plugin.com/zh/p/Blacstar7/dsh-fps-workbench/) · [npm](https://www.npmjs.com/package/dsh-fps-workbench) · [GitHub](https://github.com/Blacstar7/dsh-fps-workbench)

FPS 是 **DeepSeek Harness（DSH）** 的会话插件。审稿时，可以直接在右侧的 Markdown 预览里选中要改的句子，写下批注。看完整篇，点一次「发送」，当前任务就能收到每条意见、对应的原文和文件路径。

下面用短片《末班渡船》做演示。旁白稿、两版配音和样片都在同一段对话里。点开文件就能读稿、试听或看片，回到输入框就能接着提修改意见。

![《末班渡船》的 DSH 工作区，会话和右侧栏同时显示](https://raw.githubusercontent.com/Blacstar7/dsh-fps-workbench/v0.1.85/docs/screenshots/zh/01-workspace.jpg)

截图取自 DSH 桌面端的演示会话。片中的渡船画面由 AI 生成。

## 安装

需要 **DSH 0.2.2-rc.1 或更新版本**，并启用桌面端或 Web 端的会话组件。在「插件 → 添加插件」中选择 npm 仓库，输入 `dsh-fps-workbench`。桌面端也可以运行下面的命令。

```sh
dsh plugin --profile desktop add dsh-fps-workbench
```

Web 端请把 `desktop` 换成 `web`。也可从 [GitHub Releases](https://github.com/Blacstar7/dsh-fps-workbench/releases/latest) 下载 `.tgz` 安装包。如果 DSH 提示重启，按提示操作即可。

## 在原文旁写批注

旁白稿的第一句是「末班船离岸前，码头上只剩下风声」。如果希望片头先放一段现场声，可以在右侧预览里选中这句话，点「批注」，写下你的想法。

> 这里能听见缆绳落在甲板上的声音，留两秒原声。

点「保存」后，原文会高亮，输入框上方也会显示待发送的批注条数。

![Markdown 预览中高亮的原文和输入框上方的 3 条批注](https://raw.githubusercontent.com/Blacstar7/dsh-fps-workbench/v0.1.85/docs/screenshots/zh/02-comments.jpg)

点「3 条批注」可以逐条修改或移除。输入框留空就能发送，也可以补一句「先改文稿，配音等我确认」。DSH 接收消息后，已发送的批注会从列表中清除。

## 看片和试听

从对话或「上下文 → 输出内容」点开 **MP4、MOV 或 WebM**，视频会在右侧打开。想再看一遍片头，可以暂停，把进度条拖回开头，再点播放。

![右侧播放《末班渡船》样片，画面下方有播放控件和进度条](https://raw.githubusercontent.com/Blacstar7/dsh-fps-workbench/v0.1.85/docs/screenshots/zh/03-video.jpg)

要比较两版配音在「每天傍晚」之前停了多久，可以先听 A 版，再点 B 版，上一段会自动暂停。播放 **WAV、MP3、M4A** 等音频时，可以调节音量，也可以拖动进度条，反复听同一句。

![对话中的配音版本和右侧音频播放器](https://raw.githubusercontent.com/Blacstar7/dsh-fps-workbench/v0.1.85/docs/screenshots/zh/04-audio.jpg)

文件载入后即可播放。实际支持的编码取决于客户端。macOS 上的 DSH Desktop `0.2.3-alpha.2` 已实测上述三种音频，以及 H.264 编码的 MP4、MOV 和 VP9 编码的 WebM。

## 同名文件改过了吗？

打开会话顶栏的「上下文」，在「输出内容」里能找到这次任务生成或在回复中链接的本地文件。点文件名可预览图片、文稿、源码等内容。

核对完字幕，点文件旁的「⋯ → 确认当前版本」。后来补了一句台词，文件还叫 `字幕.srt`，旁边的「已确认」却变成了「内容已变更」。如果你在其他应用里改了字幕，回到这里点「刷新产物」就能重新核对。

![输出内容中的文件、确认状态和版本操作](https://raw.githubusercontent.com/Blacstar7/dsh-fps-workbench/v0.1.85/docs/screenshots/zh/05-outputs.jpg)

版本确认适用于 **8 MiB 以内**的文件，记录保存在本机的当前会话中。有写入记录时，文件详情还会列出对应的回合、步骤和模型信息。DSH 启用「轨迹」后，可以点「查看写入记录」打开当时的工具调用。

## 任务进行到哪一步了？

「上下文」里的「计划步骤」显示 DSH 当前提供的计划，后续对话可能会更新或清空它。样片导出到哪一步了？往下看「后台任务」，就能看到运行状态、已用时间和 DSH 返回的进度。从下方的任务入口可以查看日志或停止任务。

![任务状态面板分别显示计划步骤和后台任务](https://raw.githubusercontent.com/Blacstar7/dsh-fps-workbench/v0.1.85/docs/screenshots/zh/06-tasks.jpg)

连续读取文件、执行命令、改写文件的操作会在对话中汇成一行。点开摘要，能看到每一步的原始记录。要查模型还能读入多少内容，可看「上下文」里的可用空间估算。

## 切换会话后继续写

每个会话都有自己的草稿。粘贴参考图、拖入文件，等输入框显示「附件已保存到本机」后，即使重新加载同一客户端配置，也能回来接着写。桌面端拖入或粘贴文件夹时，输入框会插入路径引用。

![输入框里的参考图、文件和附件保存状态](https://raw.githubusercontent.com/Blacstar7/dsh-fps-workbench/v0.1.85/docs/screenshots/zh/07-drafts.jpg)

每条消息最多可附 4 张图片（每张 8 MB）和 6 个文件（每个 20 MB）。附件草稿只保存在当前设备上。DSH 接收消息或你手动移除附件后，FPS 会清除相应的草稿。连续 30 天未改动的附件会在下次加载时清理。

输入 `/` 查找命令，输入 `@` 引用文件或会话。启用 DSH「语音输入」并配置语音服务、授权麦克风后，可以直接说出修改意见。转写期间即使切走，文字也会回到开始录音的那段会话。

## 识图和生图

如果当前模型只能读文字，可以在「插件 → Four-pointed star → 辅助识图」选一个视觉模型，也可以让 FPS 自动选择。发送前，图片旁会显示辅助模型。它会收到原图和你的问题，再把描述交给当前模型。识图可能产生费用。若指定模型识图失败，草稿会保留，换个模型即可再试。

![Four-pointed star 插件中的图片相关设置](https://raw.githubusercontent.com/Blacstar7/dsh-fps-workbench/v0.1.85/docs/screenshots/zh/08-tools.jpg)

「图片生成」提供 Z-Image Turbo、CogView-3-Flash、Pollinations 和本机 ComfyUI，四项默认关闭。云端服务会收到生图提示词。使用本机 ComfyUI 还需手动下载并安装。各项的账号、额度和硬件要求见[生图指南](https://github.com/Blacstar7/dsh-fps-workbench/blob/main/locale/detail.zh.md#可选生图工具)。

## 用量和设置

| 想查看或调整的内容 | 入口 |
| --- | --- |
| 余额、花费、额度和重置时间 | 点模型旁的用量圆环。余额为零时显示 0，服务商没有返回的项目会隐藏。 |
| 模型、推理强度和权限 | 输入框下方。工具执行与审批由 DSH 管理。 |
| 服务商、API 地址和密钥 | DSH「设置 → 模型」。部分组织用量需要额外凭据。 |
| 界面语言和浅色、深色外观 | DSH「设置 → 通用设置」。FPS 跟随客户端。 |
| 更新后某项功能不可用 | 在「插件 → Four-pointed star → 兼容性自检」检查接口，或复制已去掉密钥、文件路径和对话内容的诊断摘要。 |

更多操作见[使用指南](https://github.com/Blacstar7/dsh-fps-workbench/blob/main/locale/detail.zh.md)。欢迎在 [DSH 社区帖](https://github.com/deepseek-ai/deepseek-harness/discussions/13175)反馈使用中遇到的问题。

## 从旧版更新

已安装 `dsh-fps-workbench` 的用户直接更新原插件即可。若仍在使用 `@local/claude-code-workbench`（v0.1.76 或更早版本），请先另存尚未发送的附件，再卸载旧条目，在同一 DSH 配置下安装 `dsh-fps-workbench`。原有会话、工作区、生图设置、凭据和用量配置会保留。同一客户端配置也会保留文字草稿。早期版本只在内存里保存附件，因重载丢失的附件无法恢复。

## 开发与许可

使用 Node.js 在仓库根目录运行测试。

```sh
node --test tests/*.test.mjs
```

[MIT 许可证](https://github.com/Blacstar7/dsh-fps-workbench/blob/main/LICENSE)
