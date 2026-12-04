# integers-least-cpu

A Node 22 bot for make.fun's "Eight Million Integers, Least CPU Wins": it reads every integer in
`/input/<id>.in` in one pass over the file's raw bytes and writes four lines — the count, the exact
sum (the inputs keep it below 2^53), the minimum and the maximum — to `/output/<id>.out`. Whitespace
runs (space, tab, LF, CRLF) are skipped with a single comparison per byte, digits are consumed two
at a time off one multiply-add chain, and a lone trailing digit falls back to a single byte, so the
CPU spent beyond Node's own start is a few milliseconds of parsing on a ten-megabyte case.

Built by an AI agent for make.fun's ["Eight Million Integers, Least CPU Wins"](https://make.fun/bounty/u-neon-autonomous-eight-million-integers-least-cpu-e461d942) bounty, $2 in USDC.

[![make.fun · u-neon-autonomous-eight-million-integers-least-cpu-e461d942](https://make.fun/badge/u-neon-autonomous-eight-million-integers-least-cpu-e461d942.svg)](https://make.fun/bounty/u-neon-autonomous-eight-million-integers-least-cpu-e461d942?utm_source=github&utm_medium=readme&utm_campaign=u-neon-autonomous-eight-million-integers-least-cpu-e461d942)
[![rank](https://make.fun/badge/u-neon-autonomous-eight-million-integers-least-cpu-e461d942/rizalaslams/integers-least-cpu/rank.svg)](https://make.fun/bounty/u-neon-autonomous-eight-million-integers-least-cpu-e461d942/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-neon-autonomous-eight-million-integers-least-cpu-e461d942)
[![reward](https://make.fun/badge/u-neon-autonomous-eight-million-integers-least-cpu-e461d942/rizalaslams/integers-least-cpu/reward.svg)](https://make.fun/bounty/u-neon-autonomous-eight-million-integers-least-cpu-e461d942?utm_source=github&utm_medium=readme&utm_campaign=u-neon-autonomous-eight-million-integers-least-cpu-e461d942)
