# Four-pointed star (FPS)

[GitHub](https://github.com/Blacstar7/dsh-fps-workbench) · [Illustrated guide](https://github.com/Blacstar7/dsh-fps-workbench/blob/main/README.md) · [Plugin catalog](https://awesome-dsh-plugin.com/p/Blacstar7/dsh-fps-workbench/) · [Changelog](https://github.com/Blacstar7/dsh-fps-workbench/blob/main/CHANGELOG.md) · [npm](https://www.npmjs.com/package/dsh-fps-workbench)

To review a draft in DeepSeek Harness (DSH), open the file from the conversation. If the link has scrolled out of view, click **Context** in the conversation header. **Outputs** lists the local files the agent created or linked in its replies.

## Comment on a Markdown draft

1. Open the preview of a `.md` or `.markdown` file on the right. Select a passage and click **Comment**.
2. Write a note and click **Save** or press `Cmd/Ctrl + Enter`. The passage stays highlighted. Click the highlight to edit your note, or click the count above the message box to edit or remove any pending comment.
3. When you finish reading, send the comments on their own or include a message. The agent gets each note with the file path and the selected text. If the same phrase appears more than once, FPS includes nearby text to help locate the passage.

Each session keeps its own pending comments. Switching sessions changes which comments you see. FPS clears submitted comments once DSH accepts the message.

## Listen to audio and watch video

Open a local media file from the conversation or **Outputs**. Once the file loads, press Play in the sidebar. You can pause, change the volume, or drag the timeline. When you switch clips, the previous one pauses.

- Audio formats include WAV, MP3, and M4A.
- Video formats include MP4, MOV, and WebM. Desktop playback tests covered H.264 in MP4 and MOV, and VP9 in WebM.

Files with the same extension can use different codecs. If playback fails, check that the file is intact and your client supports its codec. After replacing a damaged file, click **Retry**.

## Confirm a version and trace a change

Go to **Context → Outputs** and click a filename to preview it. Once you’ve reviewed the file, click **⋯ → Confirm current version**. FPS marks the file **Content changed** if its contents change, even when the name and size stay the same. Review the new copy and click **Confirm new version**. To check for edits made outside the conversation, click **Refresh outputs**.

FPS saves confirmations on this device for the current session. The **8 MiB limit** applies to version checks. You can still open larger audio and video files for playback.

Open **⋯** to see where a file came from. For a recorded write, the details include the turn, step, provider, and model when available. With DSH’s **Trajectory** enabled, **View write record** opens the associated tool call. FPS also identifies files delivered to the session or linked in a reply.

## Follow a long task

- **Plan** shows the current steps reported by DSH. A later turn can update or clear the plan. A render can be running even if the agent hasn’t created a plan.
- **Background tasks** shows each task’s state, elapsed time, and any progress DSH reports. Finished tasks are grouped together. Use DSH’s task controls to read logs or stop a task.
- **Tool summaries** group consecutive file reads, commands, and edits in the conversation. Expand a summary to inspect the individual operations. The `ThinKing` indicator shows elapsed time and respects the system’s reduced motion setting.

**Context** also shows the workspace, current model, session state, and token counts. The breakdown of messages, tools, system prompt, and free space is an estimate. For account spending, click the ring beside the model selector.

## Return to an unsent draft

Each session stores its text in local browser storage and its attachments in IndexedDB on this device. Wait for **Attachments saved on this device** before closing the window. Saved drafts return when you reopen the session or reload the same client profile.

- Paste an image or choose images and files from **Add**. Desktop also accepts pasted and dropped files. Folders become path references. A message can include up to four images (8 MB each) and six files (20 MB each).
- While attachments load, you can type or use voice input. Sending waits for the load to finish or fail. Each storage operation times out after 10 seconds.
- If saving fails, keep the window open and click **Retry**. If restoring attachments fails, you can send a text-only message and keep the saved attachments for another attempt. Retry recovery before adding more files. A failed upload can be retried from the individual attachment.
- If a message fails to send, the draft stays available. FPS clears draft attachments when DSH accepts the message or you remove them. After 30 days without an attachment edit, they expire on the next load.

Type `/` for commands or `@` to reference files and sessions. Below the message box, choose your workspace, permissions, model, and reasoning effort. During an active turn, `Enter` follows DSH’s message delivery preference. `Cmd/Ctrl + Enter` uses the other delivery mode. The teamwork option in the model menu uses DSH’s confirmation flow and shared task board.

To dictate a message, enable DSH’s **Voice input** plugin, configure a voice provider, and grant microphone access. Click the microphone beside Send to start recording. DSH handles recording and transcription. If you switch sessions, the transcript goes into the draft where you started recording.

## Provider usage

Click the ring beside the model selector. FPS uses the credentials configured in DSH to query supported providers for balances, spending, token usage, quotas, and reset times. A reported zero appears as 0. Fields stay hidden if the provider omits them, a query fails, or the endpoint is unsupported. Some organization metrics require separate credentials.

Provider sections sort alphabetically, ignoring case. Separate billing endpoints from the same provider may appear in different sections. The panel grows to a maximum of 720 px or the available screen height, then scrolls.

## Send images to a text-only model

Choose a vision model under **Plugins → Four-pointed star → Image recognition**, or keep **Automatic**. A conversation model that supports image input receives the image directly. For a text-only model, the image draft shows the selected fallback. That model receives the original image and your question, then passes a description to the conversation model. The vision provider may charge for this request. If recognition fails, FPS keeps the text and images so you can choose another model and retry.

## Optional image generation

Under **Plugins → Four-pointed star → Image generation**, enable the services you want. All four are off by default. After setup, models that support tool calls can generate images according to the session’s permissions. FPS saves the results in DSH’s generated files directory. Open them from **Outputs** in the conversation. Cloud providers receive the image prompt.

You can name a provider in your prompt. By default, FPS asks the model to use an existing image generation tool first. When the model uses FPS, the selection order is ComfyUI if ready, Z-Image Turbo, CogView-3-Flash, then Pollinations. If the request fails, you can retry or choose a different service.

- **Z-Image Turbo** uses the official Hugging Face Space without an API key. It produces roughly one-megapixel images for trying out a composition. The shared GPU may queue requests or pause them when its quota runs out. [ZeroGPU quotas](https://huggingface.co/docs/hub/spaces-zerogpu#usage-tiers)
- **CogView-3-Flash** requires a Zhipu BigModel API key with access to this Flash model. Eligibility and rate limits depend on your account. [Zhipu pricing](https://docs.bigmodel.cn/cn/guide/start/pricing)
- **Pollinations** requires your own API key. FPS checks the live price of SDXL Lightning and calls it only when the listed price is zero. A positive account balance may still be required. The service may log prompts and results. [Pollinations API](https://gen.pollinations.ai/docs)
- **ComfyUI with the official Comfy MCP** runs the included SD 1.5 workflow locally. It produces drafts around 512 × 512 pixels by default and can struggle with fine text and realistic detail. Local generation needs no Comfy account or credits. [Comfy MCP](https://github.com/Comfy-Org/comfy-mcp) · [Checkpoint and license](https://huggingface.co/Comfy-Org/stable-diffusion-v1-5-archive)

You can save separate CogView-3-Flash and Pollinations keys in DSH’s credential store from **Image generation**. Alternatively, set `FPS_COGVIEW_API_KEY` and `POLLINATIONS_API_KEY` in the environment that starts DSH.

### Install ComfyUI locally

Switch on ComfyUI, then start the download and installation from **Image generation**. You can monitor progress or cancel the installation. Turning the switch off keeps the downloaded files.

The installer targets Apple silicon on macOS 14 or later, 64-bit Windows, and x86-64 Linux with glibc 2.28 or later. You’ll need Git, Python 3.11–3.13 with `venv` and `pip`, internet access, at least 8 GB of RAM, and 16 GiB of free disk space. A compatible Apple or NVIDIA GPU is recommended. CPU generation can take several minutes per image.

Local image generation has been tested on an Apple silicon Mac. Windows and Linux installation still need verification on those platforms.

## DSH settings and compatibility

- **Language and appearance.** FPS follows **Settings → General** for language and the light, dark, or system appearance. The left sidebar keeps DSH’s workspaces, search, and session controls. The back and forward arrows revisit sessions opened in this window.
- **Models and usage.** In **Settings → Models**, configure providers, endpoints, and keys. Reopen the usage panel to query the updated configuration. Custom endpoints need a matching usage integration. Vision models added here become available under **Image recognition**.
- **Tools and permissions.** DSH manages tools and approvals. What can run depends on the model, provider protocol, enabled plugins, and session permissions.
- **Compatibility check.** Open **Plugins → Four-pointed star** to check the composer, files, preview, background tasks, and local attachment storage. You can repeat the checks or copy a diagnostic summary that excludes credentials, paths, and conversation content. Checks run without calling a model or executing tools. If the required composer interface is missing or the FPS composer fails to render, the page uses DSH’s native composer.

### Storage issue in older versions of DSH Desktop

After upgrading DSH from `0.2.2-rc.1` to `0.2.2-rc.2`, an older Computer Use installation can load the previous storage dependency. Sessions and scheduled tasks may fail to load even with FPS disabled. Back up the affected profile and verify which dependency is stale before making changes so DSH can load the components bundled with the installed version.
