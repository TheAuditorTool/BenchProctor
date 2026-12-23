# Contributing

BenchProctor is generated. Every release rebuilds its cases, answer keys and scripts from a generator
that is not public, so a change to one of those files here would be gone in the next release. What
improves the benchmark is a report: a wrong label, a flaw that cannot take effect, a safe case that is
not safe, a pattern that gives labels away, a score the scripts count wrong.

## Reporting a defect

Open an issue on this repository, one defect per issue, with:

- the release (for example `2026.12.23`) and the path of the case or script;
- the published label and what it should be, or what is wrong;
- how you know: the input that reaches the flaw, the output of running the case, or the text that
  gives the label away.

A confirmed defect is fixed in the generator and corrected in the next release, whose changelog names
the cases it affected and links the issue. A report that is not a defect is closed with the reason.

A pull request that edits cases, answer keys or scripts cannot be merged, because the next release
regenerates those files. Put the fix you would make in the issue instead.

## Credit

An issue you opened that is closed as completed is a confirmed defect, and you can add yourself to
[Credits.md](Credits.md):

1. Open a pull request that changes only `Credits.md`.
2. Add one line at the end, `- @your-login: what you found (#issue)`, or, if you already have a line,
   add the new issue number to it.
3. A check confirms that the pull request changes only that file and only your line, and that each
   issue it adds is yours and closed as completed. The pull request is then merged as your commit, so
   GitHub lists you among the repository's contributors.

A defect is credited to its first confirmed report. Only issues on this repository are credited.
