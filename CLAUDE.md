# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

# Habit Tracker

This folder is its own project. The todo app in the parent folder (`Sp1 Part 5`) is separate: leave it alone.

## Stack
- Plain HTML, CSS and JavaScript. No framework.
- Habits are saved in localStorage.
- No build step.

## How to run
Open index.html in Chrome. No server needed.

## Architecture
- `app.js` keeps all state in a module-level `habits` array of `{ id, name, type, doneOn }`, saved as JSON in `localStorage` under the key `habits`.
  - `type` is `"good"` or `"bad"`. Habits saved before the drop-down existed have no `type` and are treated as good.
  - `doneOn` is the date (`YYYY-MM-DD`, local time) the habit was last ticked, or `null`. A habit is done today when `doneOn` equals today's date, so ticks clear themselves on a new day. Nothing resets them.
- Rendering is a full re-render: `render()` clears `#habit-list` and rebuilds every `<li>`. Any change (add, tick, delete) must update `habits`, call `save()`, then call `render()`.
- `index.html` provides the ids `app.js` looks up: `habit-form`, `habit-input`, `habit-type`, `habit-list`, `empty`, `summary`, `today-date`. Renaming one means updating both files.

## Colours
Two separate rules in `style.css`. Keep them separate.
- Done today: the `li.done` class, set by `render()` from `doneOn`. Blue.
- Good or bad: `.name.good` (green) and `.name.bad` (red) colour the habit's name only.

The browser never reads this file. If a convention here changes, `style.css` or `app.js` must be changed to match.

## Conventions
- Only three files: index.html, style.css, app.js.
- Everything is on one page.
- A habit that is done today is shown in blue.
- Every button has a word on it (for example "Add" or "Delete"), not just an icon.

## Do not
- Do not add any libraries or packages.
- Do not save passwords or personal information.
