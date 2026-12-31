# Hold the relic

A tower defense game where Twitch chat is the enemy. The streamer builds towers; viewers spend shared energy on `!rush`, `!tank` and `!swarm` to send enemies that carry their usernames.

One HTML file, no build step.

## Play

Open `index.html` in a browser. A simulated chat plays until you enter a Twitch channel name. The chat connection is anonymous and read only, so no login or token is needed.

For OBS, add a 1920x1080 browser source with the file's address plus `?obs=1&channel=yourname`. The background is transparent, and you play through the Interact window. This has not been tested in OBS itself yet.

Keys: `1` `2` `3` build, `U` upgrade, `S` sell, `P` pause.

## Balance checks

These need Node and Playwright (`npm install playwright && npx playwright install chromium`).

```
node tests/check.js
node tests/run-length.js '[[1.18,0.95,700,8]]'
```

`check.js` plays bots against several chat styles, then checks the live chat path against a fake server. `run-length.js` prints the length in minutes of ten runs for each `[UP, DOWN, PUSH, FLARE]` setting. The target is 20 to 40 minutes.

## License

[MIT](LICENSE)
