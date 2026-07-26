# LAXMI AGRO PRODUCTS — Website

A ready-to-use website for selling Jowar Atta (sorghum flour) online, with:

- **Customer site** (`index.html`) — browse 5 varieties, search, add to cart, checkout, pay via UPI, track order.
- **Admin panel** (`admin.html`) — edit products/prices/images, view & manage all orders, print shipping/address slips, change settings.

No coding needed to run it day-to-day — everything is edited from the Admin panel in your browser.

---

## 1. How it works (important — read this)

This is a **static website** (plain HTML/CSS/JS, no backend server or database). All products, orders and settings
are stored in the visitor's own browser using `localStorage`.

**What this means in practice:**
- ✅ Great for getting a real, working, good-looking site online fast, for free.
- ✅ You (the shop owner) can log into `admin.html` **on your own device** and manage products/orders that come in **on that same device/browser**.
- ⚠️ Orders placed by customers on *their* phones are saved on *their* phones, not automatically sent to you. To actually receive orders, you have two options:
  1. **Quick/free option (recommended to start):** Keep the "Open UPI App to Pay" step as-is, and additionally have customers WhatsApp/call you their Order ID after paying (numbers are already shown on the Payment and Success pages). You check `admin.html` on the device you shared publicly, or ask them to screenshot the success page.
  2. **Proper option (recommended once you're getting real orders):** Connect a free/low-cost backend (e.g. Google Sheets via a form, Firebase, or Supabase) so every order lands in one place you can see from any device, and add real payment verification (Razorpay/PhonePe/Cashfree). I can build this next step for you if you'd like — just ask.

Similarly, **payment is not automatically verified** — no real payment gateway is connected (that requires a
registered business account with Razorpay/PhonePe/GPay Business and backend code to confirm payment). Right now:
customer pays manually via UPI to your number → clicks "I Have Completed Payment" → order is created with status
**"Claimed – Pending Verification"** → you check your bank/UPI app for the actual credit → mark it **"Verified"** in
the Admin panel. This is the standard, safe way small shops run online orders without a payment gateway.

---

## 2. First-time setup

1. Open `admin.html` in your browser. Default password: **laxmi123**
2. Go to **Settings** and update:
   - Business name / village / mandal / district (already pre-filled for Ranjini Village, Kubeer Mandal)
   - Customer care phone numbers (pre-filled: 8096045061 / 9392530367)
   - **UPI ID** — important: `9392530367@ybl` is a placeholder. Replace it with your **real UPI ID** (ask your bank
     or check your GPay/PhonePe app — it looks like `phonenumber@bankname` or `yourname@upi`). This is what makes the
     "Open UPI App to Pay" button work correctly.
3. Change the admin password under **Settings → Change Admin Password**.
4. Go to **Products** and:
   - Adjust prices per kg to match today's market rate — this updates every pack size automatically everywhere on the site.
   - Replace placeholder images: upload a clear photo of each atta packet to Google Drive/Imgur (set sharing to
     "anyone with the link"), then paste the **direct image link** into the "Image URL" field.
   - Add/remove varieties any time with **+ Add Variety** / **Delete Variety**.

---

## 3. Managing orders

- **Admin → Orders** shows every order placed on that browser: customer, address, items, total, payment & order status.
- Click **View / Print** to see full order + delivery address, update **Payment Status** (Pending → Claimed →
  Verified) and **Order Status** (Placed → Payment Verified → Packed → Shipped → Delivered), and to
  **print an address/order slip** for packing.
- Customers can check their own order any time on the **Track Order** page using their Order ID or phone number.

---

## 4. Deploying to GitHub + Vercel (free hosting)

### A. Push to GitHub
```bash
cd laxmi-agro
git init
git add .
git commit -m "Laxmi Agro Products website"
```
Then on GitHub.com:
1. Create a new repository (e.g. `laxmi-agro-products`) — do **not** initialize it with a README.
2. Copy the commands GitHub shows under "…or push an existing repository from the command line", e.g.:
```bash
git remote add origin https://github.com/YOUR-USERNAME/laxmi-agro-products.git
git branch -M main
git push -u origin main
```

### B. Deploy on Vercel
1. Go to [vercel.com](https://vercel.com) and sign in with your GitHub account.
2. Click **Add New → Project**, select your `laxmi-agro-products` repo.
3. Framework preset: choose **"Other"** (this is a plain static site — no build step needed).
4. Click **Deploy**. In under a minute you'll get a live link like `laxmi-agro-products.vercel.app`.
5. (Optional) Under Project Settings → Domains, connect a custom domain like `laxmiagro.in` if you buy one.

Every time you push a change to GitHub (e.g. after editing files), Vercel redeploys automatically.

---

## 5. File structure

```
laxmi-agro/
├── index.html          Customer storefront (shop, search, cart, checkout, track order)
├── success.html         Order confirmation page shown after payment
├── admin.html            Admin panel (login, products, orders, settings)
├── css/style.css         All styling
├── js/data.js            Starting product list & business info (only used the very first time)
├── js/store.js           Shared save/load logic (localStorage)
├── js/main.js             Customer-side logic
└── js/admin.js            Admin-side logic
```

## 6. Things you may want next
- Real payment gateway (Razorpay/PhonePe) so payment is verified automatically.
- A shared database (Firebase/Supabase/Google Sheets) so orders from all customer devices reach you in one place, and you can manage products from any device.
- SMS/WhatsApp order confirmation to customers.

Happy to build any of these when you're ready — just say the word.
