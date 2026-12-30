# Parity Press

Teach a list transformation with examples. Generate the same function in six programming languages without translating a prompt.

[Open Parity Press](https://winterlabs.srv1165436.hstgr.cloud/parity-press/) · [Watch the 18-second film](https://winterlabs.srv1165436.hstgr.cloud/parity-press/watch.html) · [Read the project notes](projects/parity-press/README.md)

[![Parity Press film poster](projects/parity-press/poster.jpg)](https://winterlabs.srv1165436.hstgr.cloud/parity-press/watch.html)

Built for [LangCode 2027 · Multilingual Code Generation, Task 1](https://langcode2027.github.io/task1/). OpenAI Codex developed the project and tests at Ayush Ojha’s request. See the [full credits and limitations](projects/parity-press/README.md) for the methods, data and tools used.

## Run locally

Use Node.js 22 or newer and Python 3.12 from the repository root. The browser build uses Node's built-in modules.

```sh
npm test
npm run build
npm start
```

Open [the local app](http://127.0.0.1:8090/parity-press/). The server binds to loopback. The film streams from Winter Labs.

## Browser checks

In a Python virtual environment, run these commands after the build. The test starts its own server for desktop and mobile checks.

```sh
python -m pip install -r test/requirements.txt
python -m playwright install chromium
python test/flows.py parity-press
```

To test the hosted app and film playback, run `python test/flows.py parity-press --url https://winterlabs.srv1165436.hstgr.cloud --video`.

## Source and film

The [application source](projects/parity-press/) matches the [deployed project snapshot](https://github.com/ayushozha/winter-labs-2026/tree/13cacecd8fa3fef98d2916a39995440928a303d0/projects/parity-press/) byte for byte. The per-project build and test runner are adapted for this repository.

The [Motion Studio composition](https://github.com/ayushozha/winter-labs-2026/tree/13cacecd8fa3fef98d2916a39995440928a303d0/motion/parity-press) includes the creative brief and render checks. [Download the MP4](https://winterlabs.srv1165436.hstgr.cloud/films/parity-press.mp4). The film’s SHA-256 digest is `80c2eb353ba38023528f25e1eb7cd99b849b662757b2305c4176cc31d0b5230a`.
