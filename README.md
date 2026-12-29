<div align="center">

<img src="assets/banner.svg" alt="TinyASR Voice to Text — multilingual on-device transcription" width="100%">

# 🎙️ TinyASR Voice to Text

### Multilingual speech recognition that runs **on your device** — not on a server.

**ویس‌به‌متن چندزبانه با موتور واقعی TinyASR؛ صدا روی گوشی شما پردازش می‌شود و به سرور فرستاده نمی‌شود.**

<a href="https://hamed-tools-fa.o8jmoayb87zsv-hymnje7vqj.workers.dev"><img src="assets/open-web-app.svg" alt="▶ Open the Web App — ورود به محیط وب پروژه" width="520"></a>

[![Live Demo](https://img.shields.io/badge/▶_Live_Demo-Open_the_app-e8b64c?style=for-the-badge&labelColor=0b1220)](https://hamed-tools-fa.o8jmoayb87zsv-hymnje7vqj.workers.dev)
[![CI](https://github.com/Hamedshahi5/tinyasr-voice-to-text/actions/workflows/ci.yml/badge.svg)](https://github.com/Hamedshahi5/tinyasr-voice-to-text/actions/workflows/ci.yml)
[![License: GPL-3.0](https://img.shields.io/badge/License-GPL--3.0-blue.svg)](LICENSE)
[![Cloudflare Workers](https://img.shields.io/badge/Cloudflare-Workers-f38020?logo=cloudflare&logoColor=white)](https://workers.cloudflare.com/)
[![WebAssembly](https://img.shields.io/badge/WebAssembly-on--device-654ff0?logo=webassembly&logoColor=white)](https://webassembly.org/)
[![PWA](https://img.shields.io/badge/PWA-installable-5a0fc8?logo=pwa&logoColor=white)](#-features)
[![Telegram Mini App](https://img.shields.io/badge/Telegram-Mini_App-26a5e4?logo=telegram&logoColor=white)](#-features)

**[🚀 Try the live demo](https://hamed-tools-fa.o8jmoayb87zsv-hymnje7vqj.workers.dev)** ·
[Features](#-features) · [Languages](#-languages) · [How it works](#-how-it-works) ·
[Quick start](#-quick-start) · [Privacy](#-privacy) · [Contributing](CONTRIBUTING.md)

</div>

---

<img src="assets/preview.svg" alt="App preview: live transcription, 23 speech languages, offline PWA and subtitle export" width="100%">

## ✨ Why this exists

Most voice-to-text tools upload your audio to someone else's server. This one doesn't.

The real [TinyASR](https://github.com/dkaraush/tinyasr) engine runs with **WebAssembly in your browser**, so live microphone audio and selected files are transcribed **on your phone or computer**. The Cloudflare Worker only serves the app and proxies/caches the public engine and model files. After the first model download, the app works offline as an installable PWA.

> 🔒 **Private by design:** your voice never leaves your device.

## 🚀 Features

| | |
|---|---|
| 🎙️ **Live transcription** | Microphone input with pause, resume, cancel, level meter and mic gain |
| 📁 **File queue** | Audio/video files with drag-and-drop, paste, per-file status and cancel |
| 🌍 **23 speech languages** | Persian, English, Arabic, Turkish, Russian, Chinese, Japanese, Korean and more |
| 🗣️ **5 interface languages** | فارسی · English · العربية · Türkçe · Русский, with full RTL/LTR support |
| ⏱️ **Timestamped segments** | Click a segment to hear that exact moment again |
| ✏️ **Transcript tools** | Edit, find/replace, cleanup, custom replacement dictionary and undo |
| 🕘 **On-device history** | Searchable, pinnable, renameable — last 100 transcripts with JSON import/export |
| 🎬 **Rich export** | TXT, **SRT**, **VTT**, Markdown, JSON and the recorded audio |
| 📴 **Offline PWA** | Installable app; engine and models cached on the device |
| 📱 **Telegram Mini App** | Ready/expand integration and haptics, mobile-first design |
| ⚡ **Multi-threaded WASM** | Cross-origin isolation unlocks up to 4 threads when the browser supports it |
| 🗂️ **Categorized UI** | Compact app bar, sticky quick menu with active state (Convert · Text · History · Settings) and collapsible groups keep the page uncluttered; the root link opens the tool directly |
| 🎨 **Polished UI** | Light/dark/auto theme, keyboard shortcuts, diagnostics and wake lock |

## 🌍 Languages

**Interface** (independent from the speech language): Persian (فارسی), English, Arabic (العربية), Turkish (Türkçe), Russian (Русский).
Pick it with the 🌐 selector or `?ui=fa|en|ar|tr|ru` — your choice is saved on the device.

**Speech recognition — 23 languages:**

Persian · English · Arabic · Turkish · Azerbaijani · Urdu · Kurdish · Russian · Ukrainian · Spanish · Italian · Portuguese · French · German · Hindi · Indonesian · Malay · Uzbek · Tajik · Turkmen · Chinese · Japanese · Korean

Each language model downloads on first use (about 30–39 MB, plus the VAD/engine) and is then cached on the device. Clearing site data downloads it again.

## 🧠 How it works

<img src="assets/architecture.svg" alt="Architecture: audio stays on the device while TinyASR WebAssembly transcribes it; the Worker only serves pages and public assets" width="100%">

1. **You speak or pick a file** — audio stays in the browser.
2. **TinyASR runs locally** — the WebAssembly engine and the chosen language model transcribe it on-device, multi-threaded when cross-origin isolation is available.
3. **You get the text** — edit it, search history, or export TXT/SRT/VTT/Markdown/JSON.
4. **The Worker stays out of your audio** — it serves the pages and proxies/caches the public TinyASR engine, Silero VAD, tinypar and model files.

## ⚡ Quick start

```sh
git clone https://github.com/Hamedshahi5/tinyasr-voice-to-text.git
cd tinyasr-voice-to-text
python3 build.py      # downloads the pinned upstream TinyASR page into .cache/
node test/test.mjs    # route + multilingual UI tests
```

`build.py` embeds the upstream TinyASR engine helper scripts into the voice page and produces `dist/index.html` and `dist/worker.js`.

## ☁️ Deploy to Cloudflare Workers

```sh
python3 build.py
npx wrangler deploy
```

No API keys, no database, no server-side transcription bill — the Worker is a static host plus an asset proxy/cache. Speech recognition happens in the visitor's browser.

## 🔒 Privacy

- 🎙️ Microphone audio and selected files **stay on the device**.
- 🕘 History, settings, drafts and cached models stay in browser storage on that device.
- ☁️ The Worker receives ordinary page/asset requests — **not** the audio being transcribed.
- 🚫 No accounts, no tracking of transcripts, no upload endpoint for your voice.

## ⚠️ Limitations

- The first use of each language downloads its model (about 30–39 MB); after that it comes from the device cache.
- Microphone access inside some in-app webviews (including Telegram's) depends on the host app; file transcription still works when mic access is denied.
- Segment timestamps are estimated from when text was produced, not exact word-level alignment.
- Very large or long files are bounded by the device's memory and CPU.
- Recognition quality follows TinyASR itself (Persian FLEURS WER ≈ 5.5% per upstream); names and similar-sounding words deserve a quick review.

## 🗺️ Roadmap

- [ ] Word-level timestamps when upstream exposes them in the web engine
- [ ] More interface languages
- [ ] Speaker labels / diarization experiments
- [ ] One-tap share of transcripts back into Telegram chats

Ideas and pull requests are welcome — see [CONTRIBUTING.md](CONTRIBUTING.md).

## 🌐 این پروژه به زبان‌های دیگر

<details>
<summary><b>فارسی</b></summary>

ویس‌به‌متن چندزبانه با موتور واقعی TinyASR؛ صدا روی گوشی خود کاربر پردازش می‌شود و به سرور فرستاده نمی‌شود. رابط کاربری فارسی، انگلیسی، عربی، ترکی و روسی دارد و ۲۳ زبان گفتار را پشتیبانی می‌کند. ضبط زنده، صف فایل، تاریخچه روی دستگاه و خروجی TXT و SRT و VTT و Markdown و JSON دارد و بعد از دانلود مدل، آفلاین هم کار می‌کند.

</details>

<details>
<summary><b>العربية</b></summary>

تحويل الصوت إلى نص بعدة لغات باستخدام محرك TinyASR الحقيقي على جهاز المستخدم؛ لا يتم رفع الصوت إلى الخادم. واجهة الاستخدام متاحة بالفارسية والإنجليزية والعربية والتركية والروسية، مع دعم 23 لغة للكلام، وتسجيل مباشر، وسجل على الجهاز، وتصدير TXT وSRT وVTT.

</details>

<details>
<summary><b>Türkçe</b></summary>

Gerçek TinyASR motoruyla çok dilli sesten metne dönüştürme; ses kullanıcının cihazında işlenir ve sunucuya gönderilmez. Arayüz Farsça, İngilizce, Arapça, Türkçe ve Rusça kullanılabilir; 23 konuşma dili desteklenir. Canlı kayıt, dosya kuyruğu, cihazda geçmiş ve TXT/SRT/VTT dışa aktarma içerir.

</details>

<details>
<summary><b>Русский</b></summary>

Многоязычное преобразование речи в текст на настоящем движке TinyASR; аудио обрабатывается на устройстве пользователя и не отправляется на сервер. Интерфейс доступен на персидском, английском, арабском, турецком и русском языках, поддерживаются 23 языка речи, есть живая запись, история на устройстве и экспорт TXT/SRT/VTT.

</details>

## 📄 License and attribution

This project is licensed under **GPL-3.0** — see [LICENSE](LICENSE).

It is built on **[TinyASR by dkaraush](https://github.com/dkaraush/tinyasr)**, also GPL-3.0. The pinned upstream commit, embedded engine scripts and runtime asset details are recorded in [NOTICE.md](NOTICE.md). Please keep the TinyASR attribution and license notices when redistributing this project or a modified version.

<div align="center">

**Made with 🎙️ by حامد بلوچ (Hamed Baloch)**

⭐ If this tool saved your voice from a server, consider starring the repo.

</div>
