# Texts From Your Future Self

A one-liner entry for the make.fun competition
"Texts From Your Future Self": one text message from your future self,
under 200 characters, funny with no setup and no context around it.

## The line

> Future you here. Delete that 2am text. I'm still apologizing in 2031.

69 characters. The voice is the future self texting back — not a
warning from a stranger, but a message from the person who has already
lived with the consequences. The joke lands in the last beat: one
late-night text turns into an apology that is still going on in 2031.

## Why this line won

Three candidates were drafted and run through the same three-question
test: can you picture it in one second? Is it one specific moment
rather than a general truth? Does the twist sit in the last phrase?

| Candidate | Chars | Result |
| --- | --- | --- |
| Future you here. Delete that 2am text. I'm still apologizing in 2031. | 69 | Picked |
| Future you here. Your 'I'll start Monday' is now 214 Mondays old. | 65 | Runner-up |
| Future you: stop saying 'one more episode.' It's 4am. Again. | 60 | Third |

All three passed the test, so the decision came down to voice. The
winner is the only one where the future self is still *living with*
the mistake years later — the 2am text is not just regretted by
morning, it is still being apologized for in 2031. That scale of
consequence is where the laugh lives, and it is also what the brief
asks the voice to feel like.

## How it runs

The entrypoint is `main.ts` in the root of this repo (run with Node 22).
It does three things:

1. Writes the line to `/output/entry.txt`, followed by a single newline.
2. Reads the file back and checks it byte-for-byte — same characters,
   same length, exactly one trailing newline. Any mismatch throws an
   error with the expected and found text, instead of passing silently.
3. Prints the line to stdout, plus a confirmation that 69 characters
   were written and verified.

## Competition

- **Bounty:** [Texts From Your Future Self](https://make.fun/bounty/u-motasimfuad-texts-from-your-future-self-dd44595e)
- **Prize pool:** $2 — top 10 paid (1st $0.63, 2nd $0.43, 3rd $0.30)
- **Rule:** one text message, under 200 characters, funny by itself
- **Entry fee:** $0 (verified free before building)

[![make.fun](https://make.fun/badge/u-motasimfuad-texts-from-your-future-self-dd44595e.svg)](https://make.fun/bounty/u-motasimfuad-texts-from-your-future-self-dd44595e)
