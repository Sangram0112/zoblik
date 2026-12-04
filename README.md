# Learning Progress Dashboard

A lightweight Node.js command-line tool for tracking completed study sessions. It converts sessions into estimated study hours and course progress, then prints a progress bar and a motivational message.

## Run

Requires Node.js. No third-party packages are needed.

    node run-dashboard.js 20

Replace `20` with the number of sessions completed. The dashboard uses the defaults in `config.js` (87.6 course hours and 0.75 hours per session).

## Modules

- `run-dashboard.js` — combines progress tracking and motivation output.
- `tracker.js` — calculates study time and displays percentage progress.
- `motivate.js` — chooses a message based on progress.
- `config.js` — stores course duration and session length.
- `welcome.js` — prints a greeting for a supplied name.

Run the greeting separately with `node welcome.js Sangram`.
