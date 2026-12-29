# Changelog

All notable changes to this project are documented here.

## [1.0.0] — 2026-12-29

### Added
- Multilingual interface: Persian, English, Arabic, Turkish and Russian with RTL/LTR support, independent from the speech language.
- 23 TinyASR speech languages with on-demand model download and offline cache.
- Live microphone transcription with pause/resume/cancel, level meter and mic gain.
- Audio/video file queue with drag-and-drop, paste, status and cancel.
- Clickable timestamped segments, transcript editing, find/replace, cleanup, replacement dictionary and undo.
- Searchable on-device history (last 100) with pin, rename and JSON import/export.
- Export to TXT, SRT, VTT, Markdown, JSON and recorded audio.
- Installable offline PWA and Telegram Mini App integration.
- Professional repository presentation: banner, preview, architecture diagram, badges, CI, issue/PR templates.

### Privacy
- Audio is transcribed on the device with WebAssembly; the Worker never receives it.
