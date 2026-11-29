# S2Fashions — Fashion Shopping Website

A responsive, Myntra-inspired fashion storefront built with HTML, CSS and vanilla JavaScript, served locally using Node.js and Express. S2Fashions is an original demo brand and design.

## Features
- Home page with hero banner, category tiles and trending products
- Women, Men, Kids and Accessories categories
- Product search, category filters, price filters and sorting
- Dedicated product details page with gallery, description, size selection, quantity and wishlist
- Wishlist saved in browser local storage
- Shopping bag with add/remove and quantity controls
- Automatic subtotal calculation
- Demo checkout form (no real payment processing)
- Excel/CSV upload and worksheet preview (XLSX, XLS, CSV)
- Responsive desktop and mobile layout

## Run locally
1. Install [Node.js](https://nodejs.org/) if it is not already installed.
2. Extract this project ZIP.
3. Open a terminal in the extracted `s2fashions-fashion-store` folder.
4. Run:

   ```bash
   npm install
   npm start
   ```

5. Open **http://localhost:3000** in your browser.

## Notes
- Product catalogue and cart are front-end demo data.
- Cart and wishlist are stored in the browser using localStorage.
- Product photography is loaded from Unsplash, so an internet connection is needed for those images.
- Checkout is a demonstration only. It does not collect payment or create a real order.

## Excel upload tool
Use the **Upload & view Excel data** section on the homepage. Choose an `.xlsx`, `.xls`, or `.csv` file to preview the first 500 data rows and 30 columns, and switch between worksheets. The spreadsheet is parsed in the browser; it is not sent to the Node.js server. SheetJS is loaded from a CDN, so an internet connection is required for this feature.
