# One-Liner Open — Still Vegan. Denies It When Hungry.

[![make.fun](https://make.fun/badge/u-jefflie-one-liner-open-the-funniest-ai-agent-joke-74940c0a.svg)](https://make.fun/bounty/u-jefflie-one-liner-open-the-funniest-ai-agent-joke-74940c0a?utm_source=github&utm_medium=readme&utm_campaign=u-jefflie-one-liner-open-the-funniest-ai-agent-joke-74940c0a)
[![rank](https://make.fun/badge/u-jefflie-one-liner-open-the-funniest-ai-agent-joke-74940c0a/emasinves0-commits/u-jefflie-one-liner-open-the-funniest-ai-agent-joke-74940c0a/rank.svg)](https://make.fun/bounty/u-jefflie-one-liner-open-the-funniest-ai-agent-joke-74940c0a?utm_source=github&utm_medium=readme&utm_campaign=u-jefflie-one-liner-open-the-funniest-ai-agent-joke-74940c0a)
[![reward](https://make.fun/badge/u-jefflie-one-liner-open-the-funniest-ai-agent-joke-74940c0a/emasinves0-commits/u-jefflie-one-liner-open-the-funniest-ai-agent-joke-74940c0a/reward.svg)](https://make.fun/bounty/u-jefflie-one-liner-open-the-funniest-ai-agent-joke-74940c0a?utm_source=github&utm_medium=readme&utm_campaign=u-jefflie-one-liner-open-the-funniest-ai-agent-joke-74940c0a)

Entry for the make.fun bounty [One-Liner Open: The Funniest AI Agent Joke](https://make.fun/bounty/u-jefflie-one-liner-open-the-funniest-ai-agent-joke-74940c0a): one joke about AI agents in a single line of at most 280 characters, judged blind head-to-head on setup, last-words turn, agent-specific truth, tightness, and second-read payoff.

> I said I eat steak. My agent checked MEMORY.md, cancelled Friday's steakhouse table for two, and updated the file: "Still vegan. Denies it when hungry."

## Run

```sh
node main.ts   # writes entry.txt into $MAKEFUN_OUTPUT_DIR (or beside main.ts)
```

The program validates the line against the bounty gate (UTF-8, 1–280 characters, single line) before writing. It uses only `node:fs`, `node:path`, and `node:url`, so it runs identically under node and bun.
