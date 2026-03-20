# 📍 Maps Contact Tracker

> **Free Chrome Extension for Freelancers** — Track which Google Maps businesses you've already contacted. Never send a duplicate pitch again.

💚 **100% Free · No Account · No Cloud · Open Source**

---

## 🤔 The Problem This Solves

You're a freelancer doing outreach on Google Maps — searching for restaurants, salons, gyms, or any local business to offer your services.

You open 50 tabs. You contact 20 businesses. You close your laptop.

Next day? **You have no idea which ones you already contacted.** You end up messaging the same business twice — embarrassing and unprofessional.

**Maps Contact Tracker fixes this.** It remembers every business you've contacted, right inside Google Maps.

---

## ✨ Features

| Feature | Description |
|---|---|
| 🔍 **Auto-detect** | Automatically reads the business name from Google Maps |
| 📨 **5 Status Types** | Contacted, Replied, Follow Up, Deal Done, Not Interested |
| 📝 **Notes** | Save phone number, contact name, what was discussed |
| 📊 **Dashboard** | See all contacts with stats in the popup |
| 🔎 **Search & Filter** | Find any contact instantly |
| 📥 **Export CSV** | Download all your data to Excel/Sheets |
| 🔒 **100% Private** | All data stays in YOUR browser. Nothing is uploaded anywhere. |
| ⚡ **Works Offline** | No internet needed after installation |

---

## 🚀 Installation — 5 Minutes, Zero Cost

### Step 1 — Download the Extension

Click the green **`Code`** button at the top of this page → **`Download ZIP`**

> Or click here: [⬇️ Download ZIP](../../archive/refs/heads/main.zip)

---

### Step 2 — Unzip the Folder

- **Windows:** Right-click the ZIP → `Extract All` → Choose any folder (e.g. Desktop)
- **Mac:** Double-click the ZIP — it extracts automatically

You'll get a folder called `maps-contact-tracker-main` (or similar).

---

### Step 3 — Open Chrome Extensions Page

Open Google Chrome and go to this address in the URL bar:

```
chrome://extensions/
```

---

### Step 4 — Enable Developer Mode

In the **top-right corner** of the Extensions page, toggle **"Developer mode"** to ON.

```
┌─────────────────────────────────────┐
│  Extensions          Developer mode ●│  ← Turn this ON
└─────────────────────────────────────┘
```

---

### Step 5 — Load the Extension

1. Click the **"Load unpacked"** button (appears after enabling Developer mode)
2. A file picker opens — navigate to the folder you unzipped in Step 2
3. Select the folder and click **"Select Folder"**

---

### Step 6 — Done! 🎉

The extension is now installed. You'll see the 📍 icon in your Chrome toolbar.

**Open Google Maps → Search any business → The widget appears in the bottom-right corner!**

---

## 📖 How to Use

### Marking a Business as Contacted

1. Go to [Google Maps](https://maps.google.com)
2. Search for any business and click on it
3. The **Maps Contact Tracker widget** appears in the bottom-right
4. Click **"Mark as Contacted"**
5. Choose a status and add your notes
6. Click **"Save Contact"** ✅

### Viewing All Your Contacts

Click the 📍 **Maps Contact Tracker icon** in your Chrome toolbar to open the dashboard.

From the dashboard you can:
- See total contacts, replies, follow-ups, and deals
- Filter by status
- Search by business name or note
- Export everything to CSV
- Delete individual contacts or clear all

### Updating a Contact

Visit the same business on Google Maps → The widget shows the saved status → Click **"Edit"** to update.

---

## 🎯 Status Guide

| Status | When to Use |
|---|---|
| 📨 **Contacted** | You've sent a message or called, waiting for reply |
| 💬 **Replied** | They responded to you |
| 🔔 **Follow Up** | Need to reach out again |
| 🤝 **Deal Done** | You got the client! |
| 👎 **Not Interested** | They said no or not a good fit |

---

## ❓ FAQ

**Q: Is this really free?**
Yes. 100% free. No hidden charges, no premium plan, no account required.

**Q: Where is my data stored?**
All data is stored locally in your Chrome browser using `chrome.storage.local`. Nothing is sent to any server.

**Q: Will it work on other browsers?**
Currently only Chrome and Chromium-based browsers (Edge, Brave, Opera) are supported.

**Q: What if Google Maps updates and the widget stops showing?**
Open an [Issue](../../issues) on GitHub and I'll fix it quickly.

**Q: Can I use this on multiple computers?**
Currently data is stored per-browser. Export your CSV to back it up and re-import manually.

**Q: Does it slow down Google Maps?**
No. The extension is extremely lightweight — pure vanilla JavaScript, no libraries.

---

## 🛠️ Tech Stack

- **Vanilla JavaScript** — no frameworks, no dependencies
- **Chrome Extension Manifest V3** — latest Chrome extension standard
- **`chrome.storage.local`** — for offline data persistence

---

## 📁 Project Structure

```
maps-contact-tracker/
├── manifest.json      ← Extension config & permissions
├── content.js         ← Widget injected into Google Maps
├── popup.html         ← Dashboard (click extension icon)
├── styles.css         ← All styles for widget & form
└── icons/
    ├── icon16.png
    ├── icon48.png
    └── icon128.png
```

---

## 🤝 Contributing

Contributions are welcome! Here's how:

1. Fork this repository
2. Create a branch: `git checkout -b feature/your-feature`
3. Make your changes
4. Submit a Pull Request

Have a bug or idea? [Open an Issue](../../issues) — I read every one.

---

## 📄 License

**MIT License** — Free to use, modify, and distribute. See [LICENSE](LICENSE) for details.

---

## ⭐ Support This Project

If this extension saved you time, please:
- Give it a **⭐ Star** on GitHub — it helps others find it
- Share it with fellow freelancers
- Open an issue if you find a bug

---

*Built for freelancers, by a freelancer. Your outreach deserves to be organized. 🚀*

---

## 📸 Output

![Screenshot 1](img/Screenshot%202026-03-20%20191718.png)

![Screenshot 2](img/Screenshot%202026-03-20%20191730.png)

![Screenshot 3](img/Screenshot%202026-03-20%20191749.png)
