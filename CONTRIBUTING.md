# Contributing

Thanks for helping make on-device transcription better. 🎙️

## Ground rules

- **Privacy first:** audio must never be uploaded. Any change that sends microphone audio or selected files to a server will not be merged.
- **Keep attribution:** TinyASR credit and the GPL-3.0 license notices in `NOTICE.md` and `LICENSE` must stay intact.
- **Mobile first:** test layout changes at a phone width (about 390px) and in both RTL and LTR interface languages.
- **No secrets:** never commit tokens, API keys or personal data.

## Development

```sh
python3 build.py     # build dist/index.html + dist/worker.js
node test/test.mjs   # route + multilingual UI tests
```

The build downloads the pinned upstream TinyASR web page into `.cache/` on first run.

## Pull requests

1. Describe what changed and why, with a screenshot for UI changes.
2. Keep interface strings in parity across `fa`, `en`, `ar`, `tr`, `ru` — the tests enforce this.
3. Run the build and tests above; CI runs the same checks.
4. Small, focused PRs merge fastest.

## Reporting bugs

Use the bug report template and include your browser, device, interface language and speech language. Never attach private audio you do not want public.
