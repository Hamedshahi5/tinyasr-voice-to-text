# Attribution and license notice

This app is built on **TinyASR** by dkaraush:

- Upstream project: https://github.com/dkaraush/tinyasr
- Pinned upstream commit used by `build.py`: `8bdecc4d2bdd3eb53f3c7961372f8b102ea86dd0`
- Upstream license: GNU General Public License v3.0 (GPL-3.0), with the upstream app-store additional permission in `LICENSE-EXCEPTION.md`

The build embeds the upstream TinyASR web engine helper scripts and, at runtime, the Worker proxies/caches the public TinyASR WebAssembly engine, Silero VAD, tinypar, and language model files. Corresponding upstream source is available from the project and pinned commit above.

This repository is distributed under GPL-3.0. Keep the TinyASR attribution and license notices when redistributing it or a modified version.
