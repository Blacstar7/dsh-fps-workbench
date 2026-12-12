# Changelog · 更新日志

<!--
新版本先写简体中文，再写 English。每种语言分为「现在能用什么新功能」和「修好了哪些问题」。
新功能写明从哪里打开、点什么、操作后会看到什么。需要设置或有使用限制时，放在对应功能下面。
修复写明用户以前会遇到什么问题和升级后会怎样。两种语言保持相同的顺序和信息。
-->

## [0.1.85](https://github.com/Blacstar7/dsh-fps-workbench/releases/tag/v0.1.85) — 2026-12-12

### 简体中文

#### 插件介绍和使用指南

中英文说明各换了 8 张 DSH 桌面端截图。跟着短片《末班渡船》的审稿过程，可以看到怎样一次发出三条批注、对比两版配音、拖动进度条看片，以及怎样发现同名字幕文件有了改动。

这次只更新了介绍、截图和文档。已安装 0.1.84 的用户可以直接使用图中的功能。

### English

#### Plugin overview and guides

The English and Chinese guides each have eight new DSH Desktop screenshots. Follow a review of *The Last Ferry* to see how to send three comments together, compare two voice takes, scrub through a rough cut, and spot changes to a caption file that kept its name.

This release updates the plugin description, screenshots, and documentation. All the features shown are available in 0.1.84.

## [0.1.84](https://github.com/Blacstar7/dsh-fps-workbench/releases/tag/v0.1.84) — 2026-12-11

### 简体中文

#### 现在能用什么新功能

- 从对话或「输出内容」点开 MP4、MOV 或 WebM，可以直接在右侧预览中播放、暂停或拖动进度条。切换文件时，上一段视频会暂停。
- 在对话或「输出内容」中点开音频链接，右侧预览即可试听 WAV、MP3、M4A 等文件。点播放、暂停或拖动进度条，可以对照多段配音；切换样音会停止上一段。

文件载入后即可播放。视频已在 DSH 桌面端实测 H.264 编码的 MP4 和 MOV，以及 VP9 编码的 WebM。其他编码的播放支持取决于客户端。

### English

#### What you can do now

- Open an MP4, MOV, or WebM from the conversation or **Outputs** to play, pause, or scrub through the video in the right sidebar. Switching files pauses the previous video.
- Open an audio link in the conversation or **Outputs** to listen to WAV, MP3, and M4A files in the right sidebar. Play, pause, or scrub through a recording. Switching clips stops the previous one.

Playback starts on demand after the file loads. Tested in DSH Desktop with H.264 in MP4 and MOV, and VP9 in WebM. Support for other codecs depends on the client.

## [0.1.83](https://github.com/Blacstar7/dsh-fps-workbench/releases/tag/v0.1.83) — 2026-12-11

### 简体中文

#### 现在能用什么新功能

- **在 Markdown 原文旁写批注。** 在 DSH 右侧预览中选中文字，点「批注」，写下意见并保存。原文会高亮，输入框上方会显示「1 条批注」或对应的总数。点开条数可以编辑或移除意见。
- **把批注交给当前任务。** 输入框留空直接发送，或写一句「继续」再发。任务会收到每条批注的文件路径、选中原文和意见。DSH 接收后，待发计数清空。切换中英文界面时，按钮、条数和发送说明会随语言切换，已写的意见保留原文。

### English

#### What you can do now

- **Comment on a Markdown passage.** Select text in DSH’s right-hand preview, click **Comment**, enter your feedback, and save. The passage is highlighted and a count such as **1 Comment** or **2 Comments** appears above the message box. Click the count to edit or remove a comment.
- **Send feedback to the current task.** Press Send with the input empty, or add a message such as “Continue.” The task receives the file path, selected passage, and feedback for each comment. The count clears when DSH accepts the message. Switching between Chinese and English updates the controls, count, and submission instructions while preserving your comments as written.

## [0.1.82](https://github.com/Blacstar7/dsh-fps-workbench/releases/tag/v0.1.82) — 2026-11-18

### 简体中文

#### 现在能用什么新功能

1. **看过的文件被改了，FPS 会提醒您再看一遍。** 在会话顶栏打开「上下文」，找到右侧的「输出内容」。看完报告或图片后，点文件旁的「⋯ → 确认当前版本」。比如确认后有人在会话里覆盖了 `封面.png`，即使文件名和大小都一样，那一行也会提示「内容已变更」。打开新版看完后，点「确认新版本」。支持 8 MiB 以内的文件。
2. **查一份文件是哪一轮、哪一步改的。** 在「上下文 → 输出内容」点文件旁的「⋯」。有写入记录时，详情会显示回合、步骤，以及记录到的模型和服务商。如果 DSH 已启用「轨迹」，点「查看写入记录」就能跳到那次操作。
3. **自己选哪个模型来读截图。** 打开「插件 → Four-pointed star → 辅助识图」，从已配置的视觉模型中选一个。给只支持文字的主模型附上截图时，输入框会先显示选好的辅助模型。发送后，它先读截图，再由主模型根据描述回答。如果辅助模型失败，图片和文字会留在草稿里，您可以换一个再发。

#### 修好了哪些问题

- **附件一时读不出来，草稿仍能找回。** 如果输入框提示恢复失败，先发一条纯文字也会保留已保存的附件。点「重试」可以再次恢复附件。
- **以文件路径开头的消息可以直接发。** 例如输入 `/tmp/report.md 帮我看看这份报告`，现在会作为普通消息发送。
- **同名文件改写后，产物栏会刷新。** 在会话里更新同名封面后，文件会移到产物栏前面，缩略图也会显示新版。

### English

#### What you can do now

1. **See when a file you reviewed has changed.** Open **Context → Outputs** from the conversation header. After previewing a file, choose **⋯ → Confirm current version** beside it. If its content is replaced, the row shows **Content changed**, even when the file keeps its name and size. Preview the new file and select **Confirm new version**. This works for files up to 8 MiB.
2. **Find the step that changed a file.** In **Context → Outputs**, choose **⋯** beside the file. When a write was recorded, the details show its turn, step, and any recorded model and provider. With DSH's **Trajectory** view enabled, **View write record** opens the corresponding tool call.
3. **Choose which model reads your screenshots.** Go to **Plugins → Four-pointed star → Image recognition** and choose a configured vision model. When the conversation model accepts only text, the composer shows the selected fallback beside the image draft. The fallback reads the screenshot and the conversation model answers using its description. If recognition fails, the image and text stay in the draft so you can choose another model and retry.

#### What was fixed

- **Saved attachments can recover after a temporary read failure.** Sending a text-only message preserves the saved attachments. Use **Retry** in the composer to restore them.
- **Messages can start with a file path.** For example, `/tmp/report.md Please review this report` now sends as a regular message.
- **The output list refreshes after a file is replaced.** When a conversation rewrites the same cover file, it moves toward the top of **Outputs** and the thumbnail shows the new image.

## [0.1.81](https://github.com/Blacstar7/dsh-fps-workbench/releases/tag/v0.1.81) — 2026-11-14

### English

- Use DSH's native agent teamwork control in the FPS model menu. The information button opens the native explanation above the menu. Teamwork still uses DSH's confirmation and shared task board.
- Keep the selected reasoning effort when reselecting the current model. Show provider catalog errors with a retry action and support native model labels and menu options.
- Restore the native plan mode exit, continuation after a recoverable failure, feedback dialog, and the shortcut to steer queued messages.
- Accept file paste outside the editor and restore document-level file drop. On Desktop, dropped or pasted folders become path references. A failed file upload can be retried from its draft chip.
- Verified on macOS with DSH 0.2.2-rc.3. Agent teamwork and subagent model selection follow the authorization recorded by DSH for each session.

### 简体中文

- FPS 模型菜单接回 DSH 原生智能体团队开关。信息按钮可在菜单上方打开原生说明，团队确认与共享任务板沿用 DSH 原生操作。
- 重选当前模型时保留推理强度。模型菜单显示服务商目录加载失败及重试入口，并接回原生模型标签和菜单扩展。
- 恢复原生计划模式退出、可恢复失败后的继续生成、反馈表单及引导排队消息的快捷键。
- 支持在输入框外粘贴文件，恢复窗口内文件拖放。桌面端拖入或粘贴的文件夹会转为路径引用；单个文件上传失败时，可在该附件上重试。
- 已在 macOS 的 DSH 0.2.2-rc.3 验证。团队协作与子智能体模型选择遵循 DSH 为各会话记录的授权。

## [0.1.80](https://github.com/Blacstar7/dsh-fps-workbench/releases/tag/v0.1.80) — 2026-11-13

### English

- Fix the missing FPS settings panel after installation as `dsh-fps-workbench`: bind the panel to the published package name instead of the legacy local package name. Image-generation settings and passive compatibility checks are visible again.
- Add GitHub repository, plugin catalog, changelog, and npm links to both READMEs and both in-app detail pages.
- Keep existing settings, credential references, usage configuration, attachment drafts, and persistent context-tab identifiers unchanged. Updating from v0.1.79 does not require uninstalling or reconfiguring FPS; it also replaces the temporary local settings-panel correction.
- Add a regression test that activates the real client plugin, resolves the settings contribution using the package manifest name, and verifies cleanup and reactivation. Native input, voice, and background-task integration logic is unchanged.

### 简体中文

- 修复以 `dsh-fps-workbench` 安装后 FPS 设置面板缺失的问题：设置区改为绑定正式发布包名，不再绑定旧本地包名。生图设置和被动兼容性自检恢复显示。
- 中英文 README 及应用内详情均补充 GitHub 仓库、插件目录、更新日志和 npm 链接。
- 沿用原有设置、凭据引用、用量配置、附件草稿和上下文标签存储标识。从 v0.1.79 更新无需卸载或重新配置，也会替代此前的本机临时设置面板修正。
- 新增回归测试，实际激活客户端插件，按包清单名称查找设置区，并验证卸载清理和重新激活。原生输入、语音和后台任务的集成逻辑不变。

## [0.1.79](https://github.com/Blacstar7/dsh-fps-workbench/releases/tag/v0.1.79) — 2026-11-13

### English

- Persist unsent image/file drafts in device-local IndexedDB, restore them after reload, and keep failed submissions. Accepted drafts and explicit removals are cleared; attachments expire on load after 30 days without an attachment edit. Storage failures offer retry.
- Add a Context task-status section with native plan steps, live background jobs, elapsed time, and collapsed terminal states. Native job details, logs, permissions, and stop behavior remain in DSH.
- Add passive compatibility checks and a credential-free diagnostic summary to plugin settings. Fall back to the native composer when the input contract is unavailable or the FPS composer fails to render.
- Harden native integration cleanup: composer fallback releases the voice mirror and subscription, stale fallback callbacks cannot remove a newer composer, and optional job/voice registration errors stay isolated. Locate the native voice contribution regardless of slot order. Draft storage operations time out after 10 seconds; loading drafts no longer locks text editing or voice input.
- Rewrite both READMEs around long-task visibility, output discovery, draft recovery, usage, and native integration. Add separate English and Chinese desktop screenshot sets, and update installation/migration guidance.
- Add optional OpenAI organization spend and token totals when a separate local credential reference is configured. Credentials and personal usage configuration are never bundled.
- Include 12 fullscreen dark-mode screenshots with visible sidebars, bilingual guides, and a storefront screenshot manifest in the published package.
- Verified on macOS DSH 0.2.2-rc.2, including real microphone transcription and session switching with attachment drafts. This is not a guarantee of compatibility with every host version or voice provider.

### 简体中文

- 未发送图片和文件写入本机 IndexedDB，重载后恢复，发送失败保留。发送被接收或手动移除后清除；连续 30 天未修改的附件在下次加载时过期。存储失败支持重试。
- 上下文新增任务状态区，显示原生计划步骤、后台任务、实际用时和折叠的结束状态。详情、日志、权限和停止逻辑继续使用 DSH 原生实现。
- 插件设置新增兼容性自检和不含凭据的诊断摘要。输入框接口不匹配或 FPS 输入框渲染失败时回退原生输入框。
- 加固原生接口清理：输入框回退时同时释放语音镜像及订阅，旧回退回调不会撤下新输入框，后台任务和语音插槽注册异常独立隔离。语音入口不再依赖插槽排序。草稿存储单次操作超过 10 秒会报错并允许重试，加载草稿不再锁住文字编辑和语音输入。
- 重写中英文 README，突出长任务、产物、草稿、用量和原生集成，分别配套中英文桌面截图，并更新安装与迁移说明。
- 当用户另行配置本机凭据引用时，可显示 OpenAI 组织花费与 Token 统计；安装包不包含凭据或个人用量配置。
- 发布包包含 12 张展开侧栏的全屏深色截图、双语指南和市场截图清单。
- 已在 macOS DSH 0.2.2-rc.2 验证，包括真实麦克风转写、切换会话和附件草稿共存；不代表所有宿主版本和语音服务均已验证。

## [0.1.78](https://github.com/Blacstar7/dsh-fps-workbench/releases/tag/v0.1.78) — 2026-11-13

### English

- Releases from version tags use npm Trusted Publishing. The workflow waits for the exact npm version to become public and verifies the archive before attaching it to GitHub Releases.
- If you are still using the old `@local/claude-code-workbench` package, follow the one-time switch described in v0.1.77 below.

### 简体中文

- 推送版本标签后，GitHub Actions 通过 npm 可信发布发包。流程会等 npm 公开对应版本并核对安装包，再将同一份包上传到 GitHub Releases。
- 仍在使用旧包 `@local/claude-code-workbench` 的用户，可按下方 v0.1.77 的说明完成一次换装。

## [0.1.77](https://github.com/Blacstar7/dsh-fps-workbench/releases/tag/v0.1.77)

### English

- FPS is now packaged as `dsh-fps-workbench` for npm and the DSH Discover index. The GitHub repository and community catalog listing stay the same. Discover availability follows the catalog and mirror refresh.
- If you installed v0.1.76 or earlier, save unsent attachments, remove `@local/claude-code-workbench`, and install `dsh-fps-workbench` in the same DSH profile. This is a one-time switch. The new package reads the same image settings, saved credentials, and local usage settings. DSH conversations, workspaces, and text drafts in the same client profile remain available.
- Version tags trigger the release workflow for npm and GitHub. A prebuilt `.tgz` remains available through GitHub Releases.

### 简体中文

- FPS 改用公开包名 `dsh-fps-workbench`，供 npm 安装和 DSH「发现」索引收录。GitHub 仓库和社区目录条目沿用原来的地址。「发现」中的可见时间取决于目录和镜像刷新。
- 已安装 v0.1.76 或更早版本的用户，先保存未发送的附件，再卸载 `@local/claude-code-workbench`，在同一个 DSH 配置安装 `dsh-fps-workbench`。这一步只需做一次。新版沿用生图设置、已保存凭证和本地用量配置。原配置中的会话、工作区和文字草稿可以继续使用。
- 以后推送版本标签会触发 npm 和 GitHub 发布流程。GitHub Releases 继续提供预打包的 `.tgz`。

## [0.1.76](https://github.com/Blacstar7/dsh-fps-workbench/releases/tag/v0.1.76) — 2026-11-11

### English

FPS now includes optional text-to-image tools in **Plugins → Four-pointed star → Image generation**. All four switches are off by default.

- **Z-Image Turbo:** no API key; shared Hugging Face GPU quotas and queues apply.
- **CogView-3-Flash and Pollinations:** use your own API key. FPS checks the Pollinations catalog before requesting its zero-priced SDXL Lightning community model.
- **ComfyUI + official Comfy MCP:** enable the switch, then select **Download and install** to set up local generation. Setup shows progress and can be cancelled. The starter SD 1.5 workflow is intended for roughly 512 px drafts.
- A compatible DSH model can call an enabled, ready provider through the native tool system. Generated images appear in **Outputs** and open in DSH's native preview. A failed request does not switch providers automatically.
- Updated both READMEs and in-app plugin descriptions with setup, limits, and expected quality. Restart DSH after updating an existing installation.

Live generation was verified with Z-Image Turbo and with the official Comfy MCP on an Apple silicon Mac. CogView and Pollinations were tested with simulated responses; local setup was not tested on Windows or Linux.

### 简体中文

FPS 在「插件 → Four-pointed star → 图片生成」中新增可选文生图工具。四个开关默认关闭。

- **Z-Image Turbo**：无需 API Key，受 Hugging Face 共享 GPU 的排队和额度限制。
- **CogView-3-Flash 与 Pollinations**：使用自己的 API Key。调用 Pollinations 前，FPS 会查询目录，确认 SDXL Lightning 社区模型的实时标价为零。
- **ComfyUI + 官方 Comfy MCP**：开启后点「下载并安装」配置本地生图，可查看进度或取消。入门 SD 1.5 工作流适合生成约 512 像素的草图。
- 支持工具调用的 DSH 模型可通过原生工具系统调用已开启、已就绪的服务。图片进入「输出内容」，可用 DSH 原生预览打开。请求失败时不会自动换服务。
- 中英文 README 和插件详情补充了配置步骤、使用限制和预期画质。更新已有安装后，请重启 DSH。

Z-Image Turbo 已实测出图，官方 Comfy MCP 已在 Apple 芯片 Mac 上实测本地出图。智谱和 Pollinations 使用模拟响应验证；Windows 和 Linux 的本地安装未实机验证。

[Previous releases · 历史版本](https://github.com/Blacstar7/dsh-fps-workbench/releases)
