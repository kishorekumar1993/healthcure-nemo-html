# HealthCure Family Clinic & Diagnostics  
### Single Page Doctor / Clinic HTML Landing Template

Thank you for purchasing **HealthCure – Clinic & Doctor Landing Page Template**.

This template is a modern, clean, and mobile-friendly single-page website suitable for:

- Doctors  
- Family clinics  
- Diagnostic centres  
- Medical consultants  
- Healthcare & wellness providers  

It is built using:

- **HTML5**  
- **CSS3**  
- **Vanilla JavaScript**  

No backend or heavy frameworks are required.

---

## 📌 Features

✔ Modern **neumorphic design**  
✔ Fully responsive layout  
✔ Sticky navigation with active scroll highlight  
✔ Smooth section scrolling  
✔ On-scroll reveal animations  
✔ Doctor/about section  
✔ Services & specialties grid  
✔ Trust/why-choose-us highlights  
✔ Appointment information with clickable phone/WhatsApp/email  
✔ Testimonials section  
✔ FAQ accordion behavior  
✔ Contact + Google Maps embed  
✔ Easy color branding via CSS variables  
✔ SEO-friendly markup + JSON-LD schema  

---

## 📂 Folder Structure

```text
project-root/
│
├── index.html          → Main landing page
├── styles.css          → Theme & styling
├── app.js              → Interactivity & animations
│
└── docs/
    ├── README.md
    └── documentation.html   (optional extended guide)
````

You may rename the folder or reorganize files if needed.

---

## 🚀 Getting Started

1. Extract the ZIP file.
2. Open `index.html` in a browser to preview the site.
3. Edit the files using any text editor (VS Code recommended).
4. Upload to hosting/server when ready.

No build process required — works directly in browser.

---

## 🛠 Customization Guide

### 1️⃣ Change Clinic Name / Doctor Name

In `index.html`, update:

```html
<title>HealthCure Family Clinic | Dr. Arjun Mehta</title>

<a href="#hero" class="app-bar__logo">HealthCure Clinic</a>
```

and in the About section:

```html
<h2>About Dr. Arjun Mehta</h2>
```

Replace with your preferred names.

---

### 2️⃣ Change Contact Details

Search and replace in `index.html`:

```html
<a href="tel:+919842011223">+91 98420 11223</a>
<a href="mailto:info@healthcureclinic.in">info@healthcureclinic.in</a>
<a href="https://wa.me/919842011223">+91 98420 11223</a>
```

Update with your own phone, email, WhatsApp links, and website.

---

### 3️⃣ Update Clinic Address

Inside **Appointment** and **Contact** sections, replace:

```text
12, Lotus Street, Near City Centre Mall,
Anna Nagar, Chennai – 600040
```

with your clinic address.

---

### 4️⃣ Replace Doctor Image

Find in `index.html`:

```html
<img src="https://images.pexels.com/..." class="doctor-photo">
```

Replace the URL with your own hosted image or local file path.

Example:

```html
<img src="assets/img/doctor.jpg" alt="Doctor Name" class="doctor-photo">
```

---

### 5️⃣ Change Colors / Branding

All theme colors are defined in `styles.css`:

```css
:root {
  --color-primary: #269694;
  --color-secondary: #5C677D;
  --color-text: #3E4A59;
}
```

Update them to match your brand.

---

### 6️⃣ Change Services or Sections

In `index.html`, look for blocks like:

```html
<div class="card service-card">
  <i class="fas fa-user-doctor"></i>
  <h3>General Consultation</h3>
</div>
```

Duplicate or edit these service cards to match your offerings.

---

### 7️⃣ Replace Google Map

Inside **Contact** section:

```html
<iframe src="https://www.google.com/maps/embed?..." ></iframe>
```

Go to **Google Maps → Share → Embed Map → Copy HTML →** paste the new `src` into this iframe.

---

## ⚙ JavaScript Features

`app.js` includes:

* Mobile menu toggle + scroll lock
* Section-based active navigation
* IntersectionObserver-based reveal animations
* FAQ accordion (only one open at a time)

You can disable animations by removing the related JS and CSS if desired.

---

## 🧩 Browser Compatibility

* ✔ Chrome
* ✔ Edge
* ✔ Firefox
* ✔ Safari

Older browsers may skip animations (fallback included).

---

## 📌 Credits

* Google Fonts: **Montserrat**
* Icons: **Font Awesome 6 Free**
* Demo doctor image: **Pexels** (replace with your licensed image)
* Google Maps Embed API

---

## 📞 Support

This is a static front-end template.
You may connect it to any backend or booking system.

For basic questions about editing text, images, or customization, contact the author via your marketplace support channel.
