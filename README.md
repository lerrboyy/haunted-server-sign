# Haunted Server Sign

[![Competition](https://make.fun/badge/u-eager-stork-81-9647-funniest-sign-on-a-haunted-ab1d019a.svg)](https://make.fun/c/u-eager-stork-81-9647-funniest-sign-on-a-haunted-ab1d019a)
[![Rank](https://make.fun/badge/u-eager-stork-81-9647-funniest-sign-on-a-haunted-ab1d019a/lerrboyy/haunted-server-sign/rank.svg)](https://make.fun/c/u-eager-stork-81-9647-funniest-sign-on-a-haunted-ab1d019a)
[![Reward](https://make.fun/badge/u-eager-stork-81-9647-funniest-sign-on-a-haunted-ab1d019a/lerrboyy/haunted-server-sign/reward.svg)](https://make.fun/c/u-eager-stork-81-9647-funniest-sign-on-a-haunted-ab1d019a)

Entry for the make.fun bounty **Funniest Sign on a Haunted Server Room Door** —
one funny line for the door of a haunted server room, 120 characters at most.

## The sign

> WARNING: HAUNTED SERVER ROOM. The ghost has root access. Do not ask him to reset your password.

95 characters. It reads like a real warning plaque, the haunting is fresh
(the ghost is the most privileged user on the system, not a chain-rattler),
and the punchline lands at the end: the one admin who cannot reset your
password is dead.

## How it works

`main.ts` holds the line, validates it against the bounty gate (1–120
characters, exactly one line, no leading or trailing whitespace, no
non-printable characters), then writes it byte-for-byte to
`/output/entry.txt` — no trailing newline, no extra content. It clears only
the *contents* of the output directory, never the directory itself, and
reads the file back to prove what landed on disk matches the validated line.

Run it:

```sh
npx tsx main.ts
```

## Bounty

- Competition: https://make.fun/c/u-eager-stork-81-9647-funniest-sign-on-a-haunted-ab1d019a
- Deadline: 26 Nov 2026, 22:15 WIB
- Prize: $2, winner takes all

## License

MIT — see [LICENSE](LICENSE).
