---
title: See your analytics events live on your Android screen
topic: 🛠️ Dev Tools
difficulty: 🟡 Medium
subject: Android analytics testing
description: Event Box is a free floating log that shows events as they fire and warns you about Firebase limits.
tags: [android, android-developers, firebase, analytics, debugging, open-source, free]
time: 10 min
before: Filtering logcat or setting up DebugView to check an event
after: Tap a floating bubble and read events on the phone, no cable
tested: Not tested yet (written from the Event Box 1.6.0 README)
by: JpOriginDev
---

## Smart features
- **Firebase warnings**: a ⚠ marks events that break a limit, such as a name over 40 characters or more than 25 parameters. Tap it to see why.
- **Smart search**: try `screen:home`, `is:warning` or `!user_property`.
- **Shake to show**: testers shake the phone to open it (off until you enable it).
- **Spot bugs fast**: back-to-back duplicate events merge into one `×N` row.
- **Share a bug report**: long-press an event to copy it as JSON, or share the visible log.
- **Safe**: timed sessions, can be limited to debug builds, and logging never throws into your app.

## Steps
1. In `settings.gradle.kts`, add `maven("https://jitpack.io")` to your repositories.
2. Add `implementation("com.github.JpOriginDev:event-box:1.6.0")` to your app dependencies.
3. In `Application.onCreate()`, call `OGEventBoxLog.setAvailability(OGEventBoxAvailability.DEBUG_ONLY).setDebugModeDurationHours(0.5).installAndShow(this)`.
4. Next to your analytics calls, add `OGEventBoxLog.log("purchase", bundle)`.
5. Run a debug build and tap the floating bubble to see your events.

Full guide and demo: [Event Box on GitHub](https://github.com/JpOriginDev/event-box)

## Undo
Remove the dependency, the setup call and the `log` calls.

## Things to know
Needs minSdk 21, compileSdk 36+ and AGP 9.0+. Event parameters appear on screen and may include user data, so keep it on `DEBUG_ONLY`. The Firebase checks are best-effort, and the library is not affiliated with Google.
