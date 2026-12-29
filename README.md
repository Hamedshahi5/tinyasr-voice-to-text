# TinyASR Voice to Text

**Live demo:** https://hamed-tools-fa.o8jmoayb87zsv-hymnje7vqj.workers.dev

A multilingual, mobile-first voice-to-text web app and Telegram Mini App powered by the real [TinyASR](https://github.com/dkaraush/tinyasr) engine running with WebAssembly **on the visitor's device**. Audio is not uploaded to the Worker.

## Languages

- **Interface:** Persian (فارسی), English, Arabic (العربية), Turkish (Türkçe), Russian (Русский)
- **Speech recognition:** 23 languages — Persian, English, Arabic, Turkish, Azerbaijani, Urdu, Kurdish, Russian, Ukrainian, Spanish, Italian, Portuguese, French, German, Hindi, Indonesian, Malay, Uzbek, Tajik, Turkmen, Chinese, Japanese, and Korean

The interface language and speech language are independent. Choose the interface with the 🌐 selector, `?ui=fa|en|ar|tr|ru`, or the saved browser preference.

## Features

- Live microphone transcription with pause, resume, cancel, level meter, and microphone gain
- Audio/video file queue with paste and drag-and-drop
- Clickable timestamped segments and playback
- Editable transcript, find/replace, cleanup, custom replacement dictionary, and undo
- Searchable, pinnable, renameable on-device history (last 100) with JSON import/export
- TXT, SRT, VTT, Markdown, JSON, and audio export
- Light/dark/auto theme, keyboard shortcuts, diagnostics, wake lock, and offline PWA cache
- Telegram Mini App ready/expand and haptics
- Cross-origin isolation for multi-threaded WASM when the browser supports it

Each speech model is downloaded on first use (about 30–39 MB, plus the VAD/engine) and then cached on the device. Clearing site data downloads it again.

## Build and test

```sh
python3 build.py
node test/test.mjs
```

`build.py` downloads the pinned upstream TinyASR web page into `.cache/` and embeds its engine helper scripts into the voice page. It produces `dist/index.html` and `dist/worker.js`.

## Deploy to Cloudflare Workers

```sh
python3 build.py
npx wrangler deploy
```

The Worker only serves the pages and proxies/caches the public TinyASR WASM, VAD, and model assets. Speech recognition happens in the browser.

## Privacy

- Microphone audio and selected files stay on the device.
- History, settings, drafts, and cached models stay in browser storage on that device.
- The Worker receives ordinary page/asset requests, not the audio being transcribed.

## فارسی

ویس‌به‌متن چندزبانه با موتور واقعی TinyASR؛ صدا روی گوشی خود کاربر پردازش می‌شود و به سرور فرستاده نمی‌شود. رابط کاربری فارسی، انگلیسی، عربی، ترکی و روسی دارد و ۲۳ زبان گفتار را پشتیبانی می‌کند.

## العربية

تحويل الصوت إلى نص بعدة لغات باستخدام محرك TinyASR الحقيقي على جهاز المستخدم؛ لا يتم رفع الصوت إلى الخادم. واجهة الاستخدام متاحة بالفارسية والإنجليزية والعربية والتركية والروسية، مع دعم 23 لغة للكلام.

## Türkçe

Gerçek TinyASR motoruyla çok dilli sesten metne dönüştürme; ses kullanıcının cihazında işlenir ve sunucuya gönderilmez. Arayüz Farsça, İngilizce, Arapça, Türkçe ve Rusça kullanılabilir; 23 konuşma dili desteklenir.

## Русский

Многоязычное преобразование речи в текст на настоящем движке TinyASR; аудио обрабатывается на устройстве пользователя и не отправляется на сервер. Интерфейс доступен на персидском, английском, арабском, турецком и русском языках, поддерживаются 23 языка речи.

## License and attribution

This project is licensed under **GPL-3.0**. It is built on [TinyASR by dkaraush](https://github.com/dkaraush/tinyasr), also GPL-3.0. See [NOTICE.md](NOTICE.md) for the pinned upstream commit and attribution details.

Made by **حامد بلوچ (Hamed Baloch)**.
