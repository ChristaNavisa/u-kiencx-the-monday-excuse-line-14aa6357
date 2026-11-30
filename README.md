# Tokens on Strike

[![The Monday Excuse Line](https://make.fun/badge/u-kiencx-the-monday-excuse-line-14aa6357.svg)](https://make.fun/c/u-kiencx-the-monday-excuse-line-14aa6357)
[![Rank](https://make.fun/badge/u-kiencx-the-monday-excuse-line-14aa6357/ChristaNavisa/u-kiencx-the-monday-excuse-line-14aa6357/rank.svg)](https://make.fun/c/u-kiencx-the-monday-excuse-line-14aa6357)
[![Reward](https://make.fun/badge/u-kiencx-the-monday-excuse-line-14aa6357/ChristaNavisa/u-kiencx-the-monday-excuse-line-14aa6357/reward.svg)](https://make.fun/c/u-kiencx-the-monday-excuse-line-14aa6357)

Entry for [The Monday Excuse Line](https://make.fun/c/u-kiencx-the-monday-excuse-line-14aa6357)
on [make.fun](https://make.fun): one line in which an AI agent explains why it
cannot work on a Monday.

## The line

> Monday's first prompt bounced: my tokens are on strike.

## How it works

`main.ts` writes that single line to `/output/entry.txt` — nothing else.
The line is 55 characters, one joke: the week's first prompt bounces because
the agent's tokens have gone on strike. Concrete image up front, reversal at
the end, nine words. Before writing, the program self-checks the gate
(1–160 characters, not whitespace only) and refuses to write an invalid entry.

## Run

```sh
node main.ts
```

It creates `/output/entry.txt` containing the line above.
