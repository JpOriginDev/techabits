# 💡 TecHabits

**Small tech tips → smart daily habits.**

<p align="center">
  <a href="https://jporigindev.github.io/techabits/#all">
    <img src="images/open-button.svg" alt="Open TecHabits - browse all tips" width="480">
  </a>
  <br>
  <b>jporigindev.github.io/techabits/#all</b>
</p>

## ✨ What you can do

- **Find a tip:** search by word, pick a topic or tap a tag. Sort by newest, title or difficulty.
- **Read it:** open a tip and tap **Show me how** for the steps and how to undo them.
- **Move between tips:** use the **‹ ›** arrows, the arrow keys or swipe.
- **Play tips:** tap **▶ Play tips** to move on every 8 seconds, with a progress bar. Pause at any time; moving by hand also stops it.
- **Keep and pass on:** **Save** tips (kept in your browser only) or **Share** a link.
- **Light or dark:** follows your device, and 🌓 switches it.

## ➕ Add a tip

Know a useful trick? [Fill in the form](https://github.com/JpOriginDev/techabits/issues/new?template=tip.yml) (you need a free GitHub account). After review it appears on the website with your username as "Idea by".

See [CONTRIBUTING.md](CONTRIBUTING.md) for what makes a good tip and how to change the site.

## 🛠️ Run it locally

```bash
git clone https://github.com/JpOriginDev/techabits.git
cd techabits
python -m http.server 8000
```

Then open <http://localhost:8000>. There is no build step.

## 📁 Project structure

| Path | What it holds |
|------|---------------|
| `index.html` | The whole website |
| `tips/` | One Markdown file per tip, by year, month and week |
| `tips.json` | The list of tips the site loads |
| `TIP_TEMPLATE.md` | Starting point for a new tip |
| `images/` | Images used in this README |
| `.github/` | Issue forms, pull request template and the publishing workflow |
| `.nojekyll` | Tells GitHub Pages to serve the files as they are |

More: [Accessibility](ACCESSIBILITY.md) · [Security](SECURITY.md) · [Code of Conduct](CODE_OF_CONDUCT.md)

## ⚠️ Disclaimer

Menus and settings differ between devices and versions. Every tip says how to undo it. Use the tips at your own risk.

## 📄 License

[MIT](LICENSE) © 2026 Jaydeep Patel
