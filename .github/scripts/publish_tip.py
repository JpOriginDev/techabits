"""Turn an approved "Add a tip" issue into a tip file. The issue text is untrusted."""
import datetime, io, json, os, re, sys, urllib.parse

NEEDED = ["Title", "Topic", "Difficulty", "Short description", "Tags", "Before", "After", "Steps", "Undo", "Tested on"]

def read(path):
    with io.open(path, encoding="utf-8") as f:
        return f.read()

def write(path, text):
    with io.open(path, "w", encoding="utf-8", newline="\n") as f:
        f.write(text)

body = os.environ["ISSUE_BODY"].replace("\r", "")
parts = re.split(r"^### (.+)$", body, flags=re.M)
fields = {k.strip(): v.strip() for k, v in zip(parts[1::2], parts[2::2])}
fields = {k: "" if v == "_No response_" else v for k, v in fields.items()}
missing = [k for k in NEEDED if not fields.get(k)]
if missing:
    sys.exit("Missing fields: " + ", ".join(missing))

one = lambda key: " ".join(fields[key].split())
title = one("Title")
tags = [re.sub(r"[^a-z0-9]+", "-", t.lower()).strip("-") for t in fields["Tags"].split(",")]
steps = [re.sub(r"^\s*(\d+[.)]|[-*])\s*", "", s).strip() for s in fields["Steps"].split("\n")]
steps = "\n".join(f"{i}. {s}" for i, s in enumerate(filter(None, steps), 1))

today = datetime.date.today()
folder = f"tips/{today.year}/{today:%m}-{today:%B}".lower() + f"/week-{today.isocalendar()[1]:02d}"
os.makedirs(folder, exist_ok=True)
number = max([int(m.group(1)) for m in (re.match(r"(\d+)-", n) for n in os.listdir(folder)) if m], default=0) + 1
slug = re.sub(r"[^a-z0-9]+", "-", title.lower()).strip("-")[:50] or "tip"
path = f"{folder}/{number:02d}-{slug}.md"

write(path, f"""---
title: {title}
topic: {one("Topic")}
difficulty: {one("Difficulty")}
description: {one("Short description")}
tags: [{", ".join(filter(None, tags))}]
before: {one("Before")}
after: {one("After")}
tested: {one("Tested on")}
by: {os.environ["ISSUE_USER"]}
---

## Steps
{steps}

## Undo
{fields["Undo"]}

## Things to know
{fields.get("Things to know") or "Nothing special."}
""")

tips = json.loads(read("tips.json"))
write("tips.json", json.dumps(tips + [path], indent=2) + "\n")

# Add a row under the last row of the README tips table.
link = "https://jporigindev.github.io/techabits/#" + urllib.parse.quote(path, safe="")
safe = re.sub(r"([\\\[\]|<>])", r"\\\1", title)
row = f"| [{safe}]({link}) | {one('Topic')} | {one('Difficulty')} |"
lines = read("README.md").split("\n")
last = max(i for i, line in enumerate(lines) if line.startswith("|"))
lines.insert(last + 1, row)
write("README.md", "\n".join(lines))
print(path)
