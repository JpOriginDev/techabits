# Contributing to TecHabits

Thanks for helping. By contributing you agree to follow the [Code of Conduct](CODE_OF_CONDUCT.md)
and to the contribution terms below.

## Contribution terms

You keep the copyright in what you submit. By submitting a tip or a change, you confirm that it is
your own work and you give Jaydeep Patel a worldwide, royalty-free, permanent and irrevocable right
to use, edit, publish and license it as part of TecHabits. Published tips credit your GitHub
username. The project itself is [all rights reserved](LICENSE).

## Share a tip (no coding needed)

Fill in the [Add a tip form](https://github.com/JpOriginDev/techabits/issues/new?template=tip.yml).
A maintainer reviews it, and once approved it is published with your GitHub username.

A good tip:

- Solves one problem and takes a few minutes at most.
- Has been tried by you.
- Explains how to undo it and what could go wrong.
- Is written in your own words, with no ads or referral links.
- Does not weaken security or risk data loss.

## Change the code or a tip file

1. Fork the repository and create a branch.
2. For a new tip, copy [`TIP_TEMPLATE.md`](TIP_TEMPLATE.md) to
   `tips/<topic>/<short-name>.md` (for example `tips/dev-tools/`) and add that path to the end of
   `tips.json`. The list is in order, newest last.
3. Run the site locally from the repository folder: `python -m http.server 8000`,
   then open <http://localhost:8000>. Opening `index.html` directly will not load the tips.
4. Check both themes, a phone-width window and a desktop one.
5. Open a pull request.

The site is plain HTML, CSS and JavaScript with no build step. Please avoid adding dependencies.

| Path | What is in it |
|------|---------------|
| `index.html` | Page structure |
| `css/` | `themes`, `base`, `list` and `tip` styles |
| `js/` | ES modules, starting at `main.js` |
| `tips/<topic>/` | One Markdown file per tip |
| `tips.json` | The list of tips |

### Tip file format

The front matter at the top of a tip holds one `name: value` per line.

| Field | Needed | Used for |
|-------|--------|----------|
| `title`, `topic`, `difficulty`, `description` | Yes | The tip card and page |
| `tags` | Recommended | Search and tag buttons, written as `[a, b]` |
| `before`, `after` | Recommended | The before and after lines |
| `subject` | No | Extra search words |
| `time` | No | How long the tip takes |
| `by` | No | GitHub username shown as "Idea by" |

Each `## ` section in the body (Steps, Undo, Things to know or your own) appears under
**Show me how**. Text above the first `## ` section is not shown.

Tip files support headings, lists, tables, quotes, links, images, **bold**, *italic* and
`inline code`. Fenced code blocks are not supported.

## For maintainers

Read and test a submitted tip, then add the `approved` label. The
[publish workflow](.github/workflows/publish-tip.yml) creates the file, updates `tips.json`,
publishes the site and closes the issue. Check the text before approving: it is published as written.
