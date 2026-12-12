"""Turn an approved "Add a tip" issue into a tip file. The issue text is untrusted."""
import io, json, os, re, sys

NEEDED = ["Title", "Topic", "Difficulty", "Short description", "Tags", "Before", "After", "Steps", "Undo"]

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

# The folder is the topic without its emoji, e.g. "🛠️ Dev Tools" -> tips/dev-tools.
words = lambda text: re.sub(r"[^a-z0-9]+", "-", text.lower()).strip("-")
folder = "tips/" + (words(one("Topic")) or "other")
os.makedirs(folder, exist_ok=True)
slug = words(title)[:50].strip("-") or "tip"
path = f"{folder}/{slug}.md"
number = 1
while os.path.exists(path):
    number += 1
    path = f"{folder}/{slug}-{number}.md"

write(path, f"""---
title: {title}
topic: {one("Topic")}
difficulty: {one("Difficulty")}
description: {one("Short description")}
tags: [{", ".join(filter(None, tags))}]
before: {one("Before")}
after: {one("After")}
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

print(path)
