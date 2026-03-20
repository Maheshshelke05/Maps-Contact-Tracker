# I Built a Free Chrome Extension That Solves Every Freelancer's Google Maps Problem

## Stop contacting the same business twice. Here's the tool I made to fix that.

---

If you're a freelancer doing outreach on Google Maps, you know this pain.

You spend an hour searching for local businesses — restaurants, salons, gyms, dental clinics — copying their numbers, sending WhatsApp messages, making calls. You feel productive. You close your laptop.

Next morning, you open Google Maps again. You search the same area. And you have **absolutely no idea** which businesses you already contacted yesterday.

You end up messaging the same restaurant twice. The owner replies: *"You already messaged us yesterday."*

Embarrassing. Unprofessional. And completely avoidable.

---

## I Got Tired of This Problem

I was doing outreach for my freelance services — reaching out to local businesses on Google Maps. I tried keeping a spreadsheet. I tried sticky notes. I tried color-coding browser bookmarks.

Nothing worked well because **the problem happens inside Google Maps**, and none of my solutions were inside Google Maps.

So I built one that is.

---

## Introducing Maps Contact Tracker

**Maps Contact Tracker** is a free Chrome Extension that lives right inside Google Maps. Every time you open a business listing, it shows you whether you've already contacted them — and what happened.

It took me a few days to build. It's now open source and completely free for every freelancer.

Here's what it looks like in action:

> *A small widget appears in the bottom-right corner of Google Maps whenever you're viewing a business listing. If you've contacted them before, it shows the status instantly. If not, you can mark them with one click.*

---

## What It Does

**5 Contact Statuses:**
- 📨 **Contacted** — You've reached out, waiting for reply
- 💬 **Replied** — They got back to you
- 🔔 **Follow Up** — Need to reach out again
- 🤝 **Deal Done** — You landed the client!
- 👎 **Not Interested** — They passed

**Notes for every contact:**
Save the phone number you called, the person's name, what was discussed — anything you want to remember.

**Dashboard popup:**
Click the extension icon and see all your contacts in one place. Stats at the top show your total contacts, replies, follow-ups, and deals closed.

**Search and Filter:**
Looking for that restaurant you contacted last week? Search by name or filter by status.

**Export to CSV:**
Download all your contacts to a spreadsheet anytime. Your data, your control.

**100% Private:**
Everything is stored locally in your browser. Nothing is uploaded to any server. No account needed. No subscription. No data collection. Ever.

---

## How to Install It (5 Minutes)

Since this is open source and not on the Chrome Web Store, you install it manually. It sounds technical but it's actually very simple — I'll walk you through it.

### Step 1: Download the Extension

Go to the GitHub repository and click the green **Code** button → **Download ZIP**.

Link: [github.com/your-username/maps-contact-tracker](https://github.com)

### Step 2: Unzip the Folder

- **Windows:** Right-click the ZIP → Extract All
- **Mac:** Double-click the ZIP

### Step 3: Open Chrome Extensions

Type this in your Chrome address bar and press Enter:
```
chrome://extensions/
```

### Step 4: Enable Developer Mode

In the top-right corner of the Extensions page, turn on **"Developer mode"**.

### Step 5: Load the Extension

Click **"Load unpacked"** → Select the folder you unzipped → Done.

The 📍 icon will appear in your Chrome toolbar. Open Google Maps and try it on any business listing.

---

## Why I Made It Free

Honestly? Because I'm a freelancer too. I know how tight budgets can be when you're starting out or going through a slow month.

The tools that actually help freelancers do outreach shouldn't cost money. This one doesn't.

It's open source on GitHub. You can look at every line of code. You can modify it. You can contribute to it. You can fork it and build your own version.

No tricks. No "free trial." No credit card.

---

## The Technical Side (For the Curious)

If you're a developer, here's what's under the hood:

- **Pure Vanilla JavaScript** — no React, no Vue, no dependencies at all
- **Chrome Extension Manifest V3** — the latest and most secure extension standard
- **`chrome.storage.local`** — data stored directly in your browser, works offline
- **MutationObserver** — detects when you navigate between businesses on Google Maps (it's a single-page app, so normal page load events don't fire)

The whole extension is under 500 lines of code across 4 files. Clean, readable, no bloat.

---

## What's Coming Next

I'm planning to add:

- **Reminder system** — get notified to follow up after X days
- **Tags** — custom labels beyond the 5 statuses
- **Bulk actions** — update multiple contacts at once
- **Firefox support** — for non-Chrome users

If you have a feature request, open an issue on GitHub. I read every one.

---

## Get It Now — It's Free

🔗 **GitHub:** [github.com/your-username/maps-contact-tracker](https://github.com)

If this helps your freelance outreach, please give it a ⭐ on GitHub. It helps other freelancers find it.

And if you're a developer who wants to contribute — pull requests are very welcome.

---

*Happy prospecting. May your follow-up rate be high and your "Not Interested" count be low. 🚀*

---

**Tags:** `Freelancing` `Chrome Extension` `Google Maps` `Productivity` `Open Source` `JavaScript` `Tools for Freelancers`
