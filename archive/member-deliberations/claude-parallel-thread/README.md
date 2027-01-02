# Claude parallel thread: the first diagram that lied

**Member/provider:** Claude
**Dates:** March 9 and 10, 2026 (Central)
**Archive status:** Supporting evidence. Not a scored entry, and not Claude V1 or Claude V2.

Jamie ran the early prompts in more than one place. This Claude thread received
prompts 02 through 07 and drew three diagrams of its own. None was entered in
the competition. The scored Claude sources are in the
[diagram manifest](../../diagramming-shootout/diagram-manifest.csv), and the
count of 15 diagram records doesn't change.

It's kept because draft 1 is an actual first diagram of the kind the article is
about. [Prompt 03](../../diagramming-shootout/prompts/03-the-happy-path-lie.md)
was the reply to it here.

## Files

| File | What it is |
|---|---|
| `draft-1-happy-path.mmd` | The answer to Prompt 02. One fork, one dead end, and a straight run to Publish. Its only loop starts after publishing. |
| `draft-2-forks-and-loops.mmd` | The structure drawn in answer to Prompt 03, with labels reworded for Prompt 04. Revision loops, parked ideas, and a balance check between post and diagram. |
| `draft-3-five-phases.mmd` | The answer to Prompt 06. Five phases and nine style classes, delivered as "final" without being rendered. |
| `draft-3-five-phases-repaired.mmd` | A December 25, 2026 repair of draft 3. Not a March artifact. |

## Draft 3 told a different lie

Draft 3 was never checked as a picture. Rendered with Mermaid CLI 11.16.0 on
December 25, 2026, it has two faults that the source hides:

1. **Publish lands in the wrong phase.** The Medium phase mentions the Publish
   node first, so Mermaid draws it there. In the Ship phase, "Drop code in
   comments" has nowhere to go.
2. **The dashed "revision" style is on the wrong arrows.** `linkStyle` counts
   arrows in the order they're written. The numbers were off, so "Nailed it"
   looks like a retry while most real retries look like progress.

The repair moves one line below the phases and renumbers the arrow styles. No
node, label, or arrow was added or removed.

Both faults, and the repair, give the same result in Mermaid 13.0.0, checked on
January 2, 2027. A parser update doesn't fix either one, because the source is
valid. Somebody has to look at the picture.

Draft 2 has the second fault too. Four of its seven styled arrows are the wrong
ones. It's kept as written.

One limit of the repair: in the default theme, the plain arrows inside the dark
phase boxes are hard to see. Mermaid's dark theme shows them.

## Provenance

- Draft 3 is the original file, copied byte for byte.
- Draft 2 was recovered from the thread's record of the file being written. Its
  2,953 bytes match the size logged at the time.
- Draft 1 was recovered the same way. Its 1,081 bytes are identical to the file
  content in the thread's record of the write, rechecked on January 2, 2027. The
  thread logged no separate size for it, so there is no second source.
- An earlier wording of draft 2 was replaced within the thread and isn't kept
  here.
- The diagram labels are the model's wording. They aren't edited.
