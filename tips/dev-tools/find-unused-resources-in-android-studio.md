---
title: Find Unused Resources in Android Studio
topic: 🛠️ Dev Tools
difficulty: 🟢 Easy
description: Quickly find unused Android resources with Android Studio's inspection tool.
tags: [android-studio, android, unused-resources, code-cleanup]
before: Unused drawables, layouts, colors, and strings remain in your project, making manual cleanup time-consuming.
after: Android Studio finds potentially unused resources in one place, making project cleanup easier.
by: alpeshchauhan-sys
---

## Steps
1. Open your Android project in Android Studio.
2. Go to Code → Analyze Code → Run Inspection by Name.
3. Search for Unused resources.
4. Select Unused resources.
5. Choose Whole Project or a specific module.
6. Click OK or Run.
7. Review the inspection results.
8. Verify and remove unnecessary resources.

## Undo
Press Ctrl + Z if the deletion is still undoable.
Otherwise, restore deleted files using Git.

## Things to know
Dynamically accessed resources may be reported as unused.
Always verify resources before deleting them.
Commit your changes to Git before cleanup.
