# Sugar Petal — Cake Delivery Service Website

Sugar Petal is a complete, responsive bakery website built with Next.js, TypeScript and Tailwind CSS. It presents the Sugar Petal brand, showcases cakes, cupcakes and cookies, shares the business story and contact details, and lets customers prepare a detailed order request that can be sent through WhatsApp or email.

The design uses the supplied Sugar Petal logo, cover photo and Facebook page screenshot, together with a warm cocoa, cream and rose colour palette inspired by the brand.

## Assignment Explanation

### 1. Home Page

The home page is the main entry point to the Sugar Petal website. It introduces the bakery with the brand message “Sweet Moments, Freshly Baked.” and a large hero image, followed by clear **Order Now** and **Explore Our Treats** buttons. It highlights the main service benefits, displays the three product categories, shows guest-favourite products, presents a Celebration Bundle offer, features the Facebook page, and explains the three-step ordering process.

The page helps visitors quickly understand what Sugar Petal offers and guides them towards the products page or order form.

### 2. Our Products Page

The Our Products page displays the full bakery menu with photographs, descriptions, starting prices and portion information. Products are divided into three main categories and nine subcategories:

- **Cakes:** Birthday Cakes, Wedding Cakes, Customized Cakes
- **Cupcakes:** Chocolate Cupcakes, Vanilla Cupcakes, Customized Cupcakes
- **Cookies:** Chocolate Chip Cookies, Butter Cookies, Assorted Cookies

Customers can filter by main category and subcategory, or search for a product by name, flavour or description. Every product card has an **Order this** link that opens the order form with that product already selected.

### 3. About Us Page

The About Us page explains the background of Sugar Petal, its purpose and its commitment to fresh, quality bakery products. It includes the supplied cover artwork, the story of the bakery, the meaning behind the brand promise, and four values: freshness first, made personal, quality in every detail and friendly service.

The page is designed to help customers understand the brand, feel confident in the business and develop trust before placing an order.

### 4. Contact Us Page

The Contact Us page gives customers several easy ways to communicate with Sugar Petal:

- **Location:** Kottugodella, Nalanda, Sri Lanka
- **Phone:** +94 77 252 5084
- **WhatsApp:** +94 77 252 5084
- **Email:** vimaniniwandana@gmail.com

It includes clickable contact cards, an embedded Google Map with directions, a validated contact form, a helpful checklist for order enquiries and a Facebook section using the supplied page screenshot. The contact form prepares the customer's message and lets them send it through WhatsApp or their email app.

### 5. Order Now Page

The Order Now page allows customers to request cakes, cupcakes and cookies. Customers can select:

- Product category and specific product
- Flavour
- Quantity
- Required date
- Pickup or delivery, including a delivery address when needed
- Special design preferences
- Their name, phone number and preferred contact method

The form validates the information and shows a clear order summary with an estimated item total. The customer can then send the completed request through WhatsApp, email or a phone call. The page also explains that orders are confirmed only after Sugar Petal replies, and includes a frequently asked questions section.

## Key Features

- Five complete pages: Home, Our Products, About Us, Contact Us and Order Now
- Responsive desktop, tablet and mobile layouts
- Sticky navigation with an accessible mobile menu
- Interactive product category and subcategory filters
- Product search
- Category deep links such as `/products?category=cakes`
- Pre-selected products through links such as `/order?product=double-chocolate-cupcakes`
- Validated order and contact forms
- Ready-to-send WhatsApp and email messages with encoded order details
- Embedded Google Map and direct calling, WhatsApp and email links
- Custom 404 page
- SEO metadata, Open Graph metadata and a Sugar Petal favicon
- Reduced-motion support for users who prefer less animation

## Product Categories

| Main category | Subcategories |
| --- | --- |
| Cakes | Birthday Cakes, Wedding Cakes, Customized Cakes |
| Cupcakes | Chocolate Cupcakes, Vanilla Cupcakes, Customized Cupcakes |
| Cookies | Chocolate Chip Cookies, Butter Cookies, Assorted Cookies |

## Technologies Used

- **Next.js 16** with the App Router
- **React 19**
- **TypeScript**
- **Tailwind CSS 4**
- **Lucide React** for interface icons
- **next/font** with Playfair Display and Manrope

## Project Structure

```text
src/
  app/
    about/page.tsx       About Us page
    contact/page.tsx     Contact Us page
    order/page.tsx       Order Now page
    products/page.tsx    Our Products page
    page.tsx             Home page
    layout.tsx           Shared layout and metadata
    globals.css          Theme, utilities and animations
    not-found.tsx        Custom 404 page
  components/
    home/                Home page sections
    contact-form.tsx     Contact form logic
    order-form.tsx       Order form logic
    product-card.tsx     Reusable product card
    products-explorer.tsx Product filtering and search
    site-header.tsx      Responsive navigation
    site-footer.tsx      Shared footer
  lib/
    products.ts          Product catalog and flavour options
    site.ts              Business name, contact details and links
public/
  logo.jpeg              Supplied Sugar Petal logo
  cover.jpeg             Supplied Sugar Petal cover artwork
  "fb page scn shot.jpeg" Supplied Facebook page screenshot
  images/                Website product and section images
```

## Run Locally

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

To test the production build:

```bash
npm run build
npm run start
```

To run linting:

```bash
npm run lint
```

## Editing Business Details

Business information is kept in one file: `src/lib/site.ts`.

Update that file if the phone number, email address, location, Facebook URL or supplied image filenames change. The order and contact forms use the same configuration, so the WhatsApp and email links update automatically.

The current Facebook link opens a Facebook page search for “Sugar Petal Cakes”. Replace `facebookUrl` with the exact Facebook page URL when available.

## Images and Demo Content

The supplied Sugar Petal logo, cover artwork and Facebook screenshot are used directly from `public/`. The screenshot is also copied to `public/images/facebook-page.jpeg` so it loads reliably through the Next.js image optimizer.

Product and section photography currently uses small local demo images stored in `public/images/`. They were sourced from Unsplash and Pexels for the initial build and should be replaced with Sugar Petal's own product photos for final publication if desired. Using the same filenames in `public/images/` replaces the photos without changing any code.

Product names, prices, serving sizes and the Celebration Bundle offer are sample business content and can be edited in `src/lib/products.ts` and the relevant home page section component.

## Order and Contact Submission

The forms do not require a paid backend or third-party form service. When submitted, they validate the customer's details and generate a complete, pre-written message. The customer then chooses WhatsApp, email or phone to send it. No order or payment is confirmed until Sugar Petal responds.
