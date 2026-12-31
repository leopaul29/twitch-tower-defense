# Hold the relic

A tower defense game where Twitch chat is the enemy. The streamer builds towers; viewers spend shared energy on `!rush`, `!tank` and `!swarm` to send enemies that carry their usernames.

One HTML file, no build step.

## Play

Open `index.html` in a browser. A simulated chat plays until you enter a Twitch channel name. The chat connection is anonymous and read only, so no login or token is needed.

For OBS, add a 1920x1080 browser source with the file's address plus `?obs=1&channel=yourname`. The background is transparent, and you play through the Interact window. This has not been tested in OBS itself yet.

Keys: `1` `2` `3` build, `U` upgrade, `S` sell, `O` overload, `R` hold the relic, `B` Banhammer, `P` pause.

### Powers

- **Hold the relic:** press and hold the relic, then aim its beam. Towers go silent while you hold it. Six seconds of beam, up to 3 minutes of cooldown depending on how long you held it.
- **Banhammer:** pick a chatter. Their monsters vanish and they are locked out for 30 seconds, then return as a mini-boss. 2 minute cooldown. It only affects the game, never the Twitch channel.
- **Overload:** blow up one of your towers. Higher levels hit harder. The pad is unusable for 45 seconds.

### Events

Every third wave brings one: **Traitor** (a random chatter's monsters fight for you), **Bounty** (the top saboteur's monsters have double health and triple gold) or **Blackout** (you only see names).

## Balance checks

These need Node and Playwright (`npm install playwright && npx playwright install chromium`).

```
node tests/powers.js
node tests/check.js
node tests/run-length.js '[[1.18,0.95,700,8]]' powers
```

`powers.js` checks every power and event. `check.js` plays bots against several chat styles, then checks the live chat path against a fake server. `run-length.js` prints the length in minutes of eight runs for each `[UP, DOWN, PUSH, FLARE]` setting; leave out `powers` for a player who never uses them. The target is 20 to 40 minutes.

## License

[MIT](LICENSE)
