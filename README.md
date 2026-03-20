# 📍 Maps Contact Tracker

A free Chrome Extension for freelancers to track which Google Maps businesses they've already contacted — so you never contact the same place twice.

> 💚 **100% Free & Open Source** — Made with ❤️ for the freelancer community

---

## ✨ Features

- **Auto-detects** the business you're viewing on Google Maps
- **Mark contacts** with status: Contacted, Replied, Follow Up, Deal Done, Not Interested
- **Add notes** — phone number, contact name, what was discussed
- **Dashboard popup** — see all your contacts with stats
- **Search & Filter** by status or name
- **Export to CSV** — take your data anywhere
- **Works offline** — all data stored locally in your browser

---

## 📸 How It Works

1. Open any business on **Google Maps**
2. A small widget appears on the bottom-right
3. Click **"Mark as Contacted"** and fill in the details
4. Next time you visit the same business, it shows you the status instantly ✅

---

## 🚀 Installation (Free)

Since this extension is not on the Chrome Web Store, install it manually in 3 steps:

1. **Download** this repository — click the green `Code` button → `Download ZIP`
2. **Unzip** the folder anywhere on your computer
3. Open Chrome and go to `chrome://extensions/`
4. Enable **Developer Mode** (toggle in top-right corner)
5. Click **"Load unpacked"** and select the unzipped folder
6. Done! Open Google Maps and start tracking 🎉

---

## 🛠️ Tech Stack

- Vanilla JavaScript (no frameworks, no dependencies)
- Chrome Extension Manifest V3
- `chrome.storage.local` for data persistence

---

## 📁 Project Structure

```
chrome/
├── manifest.json      # Extension configuration
├── content.js         # Widget injected into Google Maps
├── popup.html         # Dashboard popup
├── styles.css         # Widget & overlay styles
└── icons/
    ├── icon16.png
    ├── icon48.png
    └── icon128.png
```

---

## 🤝 Contributing

Pull requests are welcome! Feel free to open an issue for bugs or feature requests.

---

## 📄 License

MIT License — free to use, modify, and share.

---

*Built for freelancers, by a freelancer. If this helped you, give it a ⭐ on GitHub!*
