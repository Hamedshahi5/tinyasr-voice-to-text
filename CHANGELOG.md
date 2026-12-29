# Changelog

All notable changes to this project are documented here.

## [1.2.0] — 2026-12-29

### Changed
- Removed the now-redundant tools hub and “Tools” button: the root link opens
  voice-to-text directly (308 to `/voice/`, preserving `?ui=`/`?lang=`), and
  old `/voice/` links keep working.
- Cleaner mobile UX (app version 6): compact app bar with the interface-language
  selector beside the title, full-width record/file actions, pause/cancel only
  while recording, level meter/timer only while recording, and an active state
  on the sticky quick menu.
- HTML is served `no-cache` and the offline cache was bumped to v6 so updates
  reach users without stale hub pages.

## [1.1.0] — 2026-12-29

### Changed
- Categorized, less cluttered interface (app version 5): sticky quick menu
  (Convert · Text · History · Settings), collapsible model/edit/export groups,
  and history/settings/help as collapsible cards with grouped settings.
- Group titles translated in all five interface languages; offline cache
  bumped so users get the new layout after one refresh.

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
