# Four-pointed star (FPS)

[简体中文](https://github.com/Blacstar7/dsh-fps-workbench/blob/main/README.zh.md) · [Install](#install) · [User guide](https://github.com/Blacstar7/dsh-fps-workbench/blob/main/locale/detail.en.md) · [Changelog](https://github.com/Blacstar7/dsh-fps-workbench/blob/main/CHANGELOG.md) · [Plugin catalog](https://awesome-dsh-plugin.com/p/Blacstar7/dsh-fps-workbench/) · [npm](https://www.npmjs.com/package/dsh-fps-workbench) · [GitHub](https://github.com/Blacstar7/dsh-fps-workbench)

FPS is a plugin for **DeepSeek Harness (DSH)**. Open a Markdown draft beside the conversation, select the passages you want changed, and leave a comment on each. When you’ve finished reading, send the comments together. The agent gets each note with the original text and file path.

The screenshots follow a short film called *The Last Ferry*. Its script, two voice takes, and a rough cut are all linked in one conversation. You can read the script, compare the takes, and watch the cut while you write your feedback.

![The Last Ferry in DSH, with the conversation and sidebar open side by side](https://raw.githubusercontent.com/Blacstar7/dsh-fps-workbench/v0.1.85/docs/screenshots/en/01-workspace.jpg)

Captured in a DSH Desktop demo session. The ferry image was generated with AI.

## Install

You’ll need **DSH 0.2.2-rc.1 or later** with the Desktop or Web conversation components enabled. In **Plugins → Add plugin**, choose the npm registry and enter `dsh-fps-workbench`. For Desktop, you can also run this command.

```sh
dsh plugin --profile desktop add dsh-fps-workbench
```

For a Web profile, replace `desktop` with `web`. A prebuilt `.tgz` is available from [GitHub Releases](https://github.com/Blacstar7/dsh-fps-workbench/releases/latest). Restart DSH if prompted.

## Comment on the script

The script opens with “Just before the last ferry leaves, all you can hear on the pier is the wind.” Say you’d like to hear the pier before the narration starts. Select that sentence in the preview, click **Comment**, and leave a note.

> We can hear the rope hit the deck here. Keep two seconds of location sound.

Click **Save**. The passage stays highlighted and the number of pending comments appears above the message box.

![The highlighted script and 3 Comments above the message box](https://raw.githubusercontent.com/Blacstar7/dsh-fps-workbench/v0.1.85/docs/screenshots/en/02-comments.jpg)

Click **3 Comments** to edit or remove a note. You can send the comments on their own or add an instruction such as “Revise the script first. Wait for my go-ahead before recording.” Once DSH accepts the message, the submitted comments leave the list.

## Watch a cut and compare voice takes

Open an **MP4, MOV, or WebM** from the conversation or **Context → Outputs**. The video opens in the right sidebar. To watch the opening shot again, pause the video, drag the timeline back to the start, and press Play.

![The rough cut of The Last Ferry with playback controls and a video timeline](https://raw.githubusercontent.com/Blacstar7/dsh-fps-workbench/v0.1.85/docs/screenshots/en/03-video.jpg)

To compare the pause before the line about Joe, listen to take A, then open take B. The first take pauses automatically. You can adjust the volume or drag the timeline to hear the same line again. Audio formats include **WAV, MP3, and M4A**.

![Voice takes in the conversation and the audio player in the sidebar](https://raw.githubusercontent.com/Blacstar7/dsh-fps-workbench/v0.1.85/docs/screenshots/en/04-audio.jpg)

Playback is available once the file loads. Codec support depends on your client. Tests on macOS with DSH Desktop `0.2.3-alpha.2` covered the three audio formats above, H.264 in MP4 and MOV, and VP9 in WebM.

## Check whether a file has changed

Open **Context** in the conversation header. **Outputs** lists local files the agent created or linked in its replies. Click a file to preview an image, a document, or source code.

After checking the subtitles, click **⋯ → Confirm current version** next to `Captions.srt`. In this example, a line was added to the file. Its name stayed the same, but the label changed from **Confirmed** to **Content changed**. Click **Refresh outputs** to pick up edits made in another app.

![Files in Outputs with their review status and version controls](https://raw.githubusercontent.com/Blacstar7/dsh-fps-workbench/v0.1.85/docs/screenshots/en/05-outputs.jpg)

You can confirm files up to **8 MiB**. FPS saves confirmations on this device for the current session. When a write record is available, file details show the turn, step, and recorded model information. With DSH’s **Trajectory** enabled, click **View write record** to inspect the tool call.

## See what’s still running

In **Context**, **Plan** shows the current steps reported by DSH. A later turn can replace or clear them. While the review copy exports, **Background tasks** shows its status, elapsed time, and any progress DSH reports. Use the task button below to read the log or stop the task.

![The task panel with separate sections for the plan and background tasks](https://raw.githubusercontent.com/Blacstar7/dsh-fps-workbench/v0.1.85/docs/screenshots/en/06-tasks.jpg)

FPS groups consecutive file reads, commands, and edits into a single line in the conversation. Expand it to inspect each operation. The **Context** panel also estimates how much space is left in the model’s context window.

## Pick up a draft after switching sessions

Each session keeps its own draft. Paste a reference image or drop in a file and wait for **Attachments saved on this device**. You can return to the draft even after reloading the same client profile. On Desktop, dropping or pasting a folder inserts a reference to its path.

![A draft with a reference image, a file, and the local save indicator](https://raw.githubusercontent.com/Blacstar7/dsh-fps-workbench/v0.1.85/docs/screenshots/en/07-drafts.jpg)

A message can include up to four images (8 MB each) and six files (20 MB each). Draft attachments stay on this device. FPS clears them when DSH accepts the message or you remove them. After 30 days without an attachment edit, they expire on the next load.

Type `/` for commands or `@` to reference a file or session. To dictate a note, enable DSH’s **Voice input** plugin, configure a voice provider, and allow microphone access. If you switch sessions during transcription, the text still goes into the draft where you started recording.

## Read and generate images

For a text-only conversation, choose a vision model under **Plugins → Four-pointed star → Image recognition**, or keep **Automatic**. You’ll see the fallback model beside the image before sending. It receives the original image and your question, then passes a description to the conversation model. The provider may charge for this request. If recognition fails, you can choose another model and retry with the same draft.

![Image settings in the Four-pointed star plugin](https://raw.githubusercontent.com/Blacstar7/dsh-fps-workbench/v0.1.85/docs/screenshots/en/08-tools.jpg)

**Image generation** offers Z-Image Turbo, CogView-3-Flash, Pollinations, and a local ComfyUI setup. All four are off by default. Cloud providers receive your image prompt. ComfyUI requires a separate download and installation step. See the [image generation guide](https://github.com/Blacstar7/dsh-fps-workbench/blob/main/locale/detail.en.md#optional-image-generation) for account requirements, quotas, and hardware support.

## Usage and settings

| What you need | Where to look |
| --- | --- |
| Balance, spending, quotas, and reset times | Click the ring beside the model selector. FPS shows a reported zero and hides missing fields. |
| Model, reasoning effort, and permissions | Use the controls below the message box. DSH handles execution and approvals. |
| Providers, API endpoints, and keys | Open **Settings → Models**. Some organization metrics require separate credentials. |
| Language and light or dark appearance | FPS follows DSH’s **Settings → General** preferences. |
| A feature stopped working after an update | Open **Plugins → Four-pointed star → Compatibility check**. You can copy a diagnostic summary that excludes credentials, file paths, and conversation content. |

See the [user guide](https://github.com/Blacstar7/dsh-fps-workbench/blob/main/locale/detail.en.md) for details or share feedback in the [DSH community discussion](https://github.com/deepseek-ai/deepseek-harness/discussions/13175).

## Updating an older installation

If you already use `dsh-fps-workbench`, update that package in place. If you still use `@local/claude-code-workbench` (v0.1.76 or earlier), save any unsent attachments separately, remove the old entry, then install `dsh-fps-workbench` in the same DSH profile. Sessions, workspaces, image settings, credentials, and usage settings carry over. Text drafts stay in the same client profile. Older releases stored attachments in memory, so attachments already lost in a reload cannot be recovered.

## Development and license

Run the tests with Node.js from the repository root.

```sh
node --test tests/*.test.mjs
```

[MIT License](https://github.com/Blacstar7/dsh-fps-workbench/blob/main/LICENSE)
