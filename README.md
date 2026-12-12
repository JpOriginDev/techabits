# 💡 TecHabits

**Small tech tips → smart daily habits.**

<p align="center">
  <a href="https://jporigindev.github.io/techabits/#all">
    <img src="images/open-button.svg" alt="Open TecHabits - browse all tips" width="480">
  </a>
  <br>
  <b>jporigindev.github.io/techabits/#all</b>
</p>

Search all tips by word, topic or tag, open one, tap **Show me how** for the steps, then **Save** or **Share** the ones you like.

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
| `.github/` | Issue forms and the publishing workflow |

## ⚠️ Disclaimer

Menus and settings differ between devices and versions. Every tip says what it was tested on and how to undo it. Use the tips at your own risk.

## 📄 License

[MIT](LICENSE) © 2026 Jaydeep Patel
