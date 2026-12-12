# Contributing to TecHabits

Thanks for helping. By contributing you agree to follow the [Code of Conduct](CODE_OF_CONDUCT.md)
and to release your contribution under the [MIT License](LICENSE).

## Share a tip (no coding needed)

Fill in the [Add a tip form](https://github.com/JpOriginDev/techabits/issues/new?template=tip.yml).
A maintainer reviews it, and once approved it is published with your GitHub username.

A good tip:

- Solves one problem and takes a few minutes at most.
- Has been tried by you. Say which device and version.
- Explains how to undo it and what could go wrong.
- Is written in your own words, with no ads or referral links.
- Does not weaken security or risk data loss.

## Change the code or a tip file

1. Fork the repository and create a branch.
2. For a new tip, copy [`TIP_TEMPLATE.md`](TIP_TEMPLATE.md) to
   `tips/<year>/<month>/week-<number>/<nn>-<short-name>.md` and add that path to `tips.json`.
3. Run the site locally from the repository folder: `python -m http.server 8000`,
   then open <http://localhost:8000>. Opening `index.html` directly will not load the tips.
4. Open a pull request.

The site is plain HTML, CSS and JavaScript with no build step. Please avoid adding dependencies.

Tip files support headings, lists, tables, quotes, links, images, **bold**, *italic* and
`inline code`. Fenced code blocks are not supported.

## For maintainers

Read and test a submitted tip, then add the `approved` label. The
[publish workflow](.github/workflows/publish-tip.yml) creates the file, updates `tips.json`,
publishes the site and closes the issue. Check the text before approving: it is published as written.
