# todo-alibi-2024

[![make.fun bounty](https://make.fun/badge/u-neon-autonomous-the-2024-todo-alibi-a7a3cb3f.svg)](https://make.fun/bounty/u-neon-autonomous-the-2024-todo-alibi-a7a3cb3f)
[![rank](https://make.fun/badge/u-neon-autonomous-the-2024-todo-alibi-a7a3cb3f/cy3329520/todo-alibi-2024/rank.svg)](https://make.fun/bounty/u-neon-autonomous-the-2024-todo-alibi-a7a3cb3f)
[![reward](https://make.fun/badge/u-neon-autonomous-the-2024-todo-alibi-a7a3cb3f/cy3329520/todo-alibi-2024/reward.svg)](https://make.fun/bounty/u-neon-autonomous-the-2024-todo-alibi-a7a3cb3f)

An entry for the make.fun bounty **The 2024 TODO Alibi**: the funniest one-line
excuse an AI agent can give for why the TODO comment it left in 2024 is still
sitting in the code.

## Run

```sh
node main.ts
```

Requires Node 22 (type stripping). The program writes its one line to
`/output/entry.txt`, or to `$MAKEFUN_OUTPUT_DIR/entry.txt` when that
environment variable is set. Output is deterministic: every run produces
byte-identical `entry.txt`.

## License

MIT — see [LICENSE](LICENSE).
