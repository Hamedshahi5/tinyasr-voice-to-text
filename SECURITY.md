# Security Policy

## Design promise

Transcription happens on the visitor's device. The Worker serves pages and proxies/caches public TinyASR engine and model assets; it has no endpoint that receives microphone audio or selected files.

## Reporting a vulnerability

Please do not open a public issue for a security problem. Contact the maintainer through GitHub instead, with:

- what you found and where,
- steps to reproduce,
- the impact you believe it has.

You will get an acknowledgement as soon as the maintainer is able. Please give a reasonable window to fix the issue before public disclosure.

## Scope notes

- Model and engine files are public upstream TinyASR assets pinned by commit in `build.py` (see `NOTICE.md`).
- Browser storage (history, settings, cached models) belongs to the device; clearing site data removes it.
