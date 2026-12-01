# ⚡ Amazon Now Deals Explorer

A lightweight, powerful browser bookmarklet that extracts and displays top deals on **Amazon Now (Tez)** sorted by the highest discount percentage in a clean, responsive product card grid.

---

## ✨ Features

- **Top discounts**: Uses Amazon Now's discount-sorted searches with supported discount and price refinements. Stops at the end, on a repeated page or an error, or when the best discount on a nonempty page falls below the scan minimum. **Deep scan** checks only selected categories; select all for the 98-aisle sweep. Up to four requests run in parallel with rate-limit backoff.
- **Scan details**: Expand the line above the cards for page counts, parsed and unique product counts, and each source's stop reason. If filters hide products, use **Reset filters**. Use **Show more** to see the next group of cards.
- **Keyword and category scans**: Submit a keyword to fetch results from Amazon Now, or scan the categories you select.
- **Multi-select filters**: Combine discount bands, price bands and available categories. Filter the current results by title or brand as you type.
- **Compact, responsive deals grid**: Green discount badges, progressive cards and counts, persistent sorting in every results tab, and links to each product.
- **Safe & Private**: Runs directly in your browser using your active Amazon session. No credentials or personal data are stored or transmitted elsewhere.

---

## 🚀 Installation & Setup

Choose your device below for easy step-by-step setup:

### 💻 On PC / Mac (Chrome, Edge, Brave, Safari, Firefox)
1. Show your Bookmarks bar (`Ctrl + Shift + B` on Windows or `Cmd + Shift + B` on Mac).
2. Right-click the bookmarks bar and click **"Add page..."** or **"Add bookmark"**.
3. Set the **Name** to: `⚡ Amazon Deals`
4. In the **URL / Address** field, copy and paste this code:
```javascript
javascript:(function(){var s=document.createElement('script');s.src='https://cdn.jsdelivr.net/gh/stymrj/amazon-now-deals-v2@main/amazon-now-deals.js?t='+Date.now();document.body.appendChild(s);})();
```
5. Click **Save**.

---

### 📱 On Mobile (Android / iPhone)

#### **Google Chrome (Android / iOS)**:
1. Bookmark any webpage you are currently on by tapping the **Three dots (⋮)** > **Star (⭐)**.
2. Tap **Edit** (or go to **Bookmarks** > find the bookmark > tap **⋮** > **Edit**).
3. Change the **Name** to: `⚡ Amazon Deals`
4. Delete the URL and paste the script code from above into the **URL** field.
5. Tap the back arrow to save.

#### **Safari (iPhone / iPad)**:
1. Bookmark this page or any webpage (tap the **Share icon** > **Add Bookmark** > **Save**).
2. Open your bookmarks list (tap the **Book icon**), tap **Edit** at the bottom.
3. Tap the bookmark you just created:
   - Change the name to `⚡ Amazon Deals`.
   - Clear the URL and paste the script code from above.
4. Tap **Done**.

---

## 📖 How to Use

1. Open your web browser (Chrome, Safari, Edge, Brave, etc.) and go to:
   ```
   https://www.amazon.in/tez/browse/home
   ```
   > 📱 **Note for Mobile Users**: Copy the link above and paste it directly into your mobile browser's address bar. Do not tap it as a clickable link, as your phone may open the Amazon mobile app instead of the web browser.

2. Run the bookmarklet:
   - **On PC**: Click `⚡ Amazon Deals` on your bookmarks bar.
   - **On Mobile Chrome**: Tap the address bar, type `Amazon Deals`, and tap the bookmark result with the ⭐ star icon.
   - **On Mobile Safari**: Open your bookmarks menu and tap `⚡ Amazon Deals`.

3. Choose **Top discounts** or **Deep scan**, optionally combine discount and price bands, and press **Scan**. The default is 50% off and highest discount first. To run a keyword scan, enter the keyword in the search field and submit it to open its scan setup.
4. Use **Edit filters** to run another scan with different choices. The Sort dropdown is available in **Best deals**, **All deals**, and **Saved**.

If Amazon returns HTTP 503 or reports an unsupported session, open Amazon Now normally and verify that products are available for your signed-in delivery location. The bookmarklet cannot fetch stock Amazon does not expose to that session.

---

## Troubleshooting a scan

- Start with **70%+ under ₹50 (grocery steals)**, the default for an unconfigured Quick scan. It makes one store-scoped search with Amazon's 70% and price refiners. Choose **80%+ off** or **50%+ · Any price** to broaden your scan; you can also combine your own bands.
- Quick scans stop each source at 20 pages or when a discount-sorted page is entirely below your minimum. **Scan details** shows why each source stopped. **Deep scan** keeps its category coverage: aisle pages aren't sorted by discount, so skipping their later pages could miss a deal.
- The status stays visible after a scan finishes or is stopped. The first 120 matching deals render initially; use **Show more** for the next batch. If the brand dropdown doesn't list the brand you want, try **Find a brand**.

- Check the **version badge** in the panel header. If an older hosted bookmark only toggles the panel, replace it with the latest mobile loader from the install page.
- Run a scan and open **Tools → Copy debug report** to inspect the request statuses, counts, active filters, detected Brand ID, and delivery pincode. The report redacts search terms and keeps only the tag structure of the beginning of an empty HTML response. Review the report before sharing it.
- If Amazon's scoped search results have no verifiable Amazon Now cards, the panel may show unverified matches with a warning. Try **Deep scan** to get verified Amazon Now category results. The tool does not infer an outlet name from your pincode.

## 📂 Repository Structure

- [`bot/`](bot/) - Automated Telegram deals bot (Python) with concurrent category workers, cache deduplication, and price-drop tracking.
- [`amazon-now-deals.js`](amazon-now-deals.js) - Full, readable, and documented developer source code for browser bookmarklet.
- [`loader-bookmarklet.txt`](loader-bookmarklet.txt) - 1-line bookmarklet loader template.
- [`.env.example`](.env.example) - Template environment file for the Telegram bot.
- [`README.md`](README.md) - Project documentation.

---

## 🤖 Automated Telegram Deals Bot (Python)

An automated background scanner built to monitor top deals across high-yield Amazon Now categories and alert to a Telegram channel/chat.

### ✨ Bot Features
- **Concurrent Category Workers**: 5 worker threads scanning high-deal categories in parallel.
- **Full Offset Pagination**: Traverses all widget batches per category to find deep discounts.
- **Weekly Deduplication & Cooldown**: Items at the same price alert at most once every 7 days.
- **Instant Price Drop Alerts**: If a product's price drops further, alerts immediately regardless of cooldown.
- **30-Day Cache Auto-Pruning**: Keeps `data/posted_deals.json` compact and clean.

### 🚀 Bot Setup & Usage

1. **Install Requirements**:
   ```bash
   pip install -r bot/requirements.txt
   ```

2. **Configure `.env`**:
   Copy `.env.example` to `.env`:
   ```env
   TELEGRAM_BOT_TOKEN=your_bot_token_here
   TELEGRAM_CHAT_ID=your_chat_id_here
   AMAZON_COOKIE=your_amazon_session_cookie_here
   AMAZON_BRAND_ID=your_brand_id_here
   MIN_DISCOUNT=70
   MAX_WORKERS=5
   ```

3. **Run the Bot**:
   - **Dry Run (Test scraping without sending Telegram messages)**:
     ```bash
     python -m bot.main --dry-run
     ```
   - **Live Alerting Run**:
     ```bash
     python -m bot.main
     ```
   - **Custom Discount Threshold**:
     ```bash
     python -m bot.main --min-discount 60
     ```

---

## 🛠️ Adding / Customizing Categories

To add or modify categories, edit the `categoriesRaw` string in [`amazon-now-deals.js`](amazon-now-deals.js):

```javascript
// Format: "Group Name~Subcategory Name,NodeId;Subcategory2,NodeId2|Group2~..."
var categoriesRaw =
  'Grocery~Atta Dal Rice,204870002031;Tea Coffee,204924535031|' +
  'Snacks & Bev.~Beverages,204924538031;Chips & Namkeen,215540425031';
```

---

## 📄 License

MIT License. Free to use, modify, and distribute.
