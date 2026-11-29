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
- Excel/CSV upload and worksheet preview (XLSX, XLS, CSV), including embedded XLSX product photos and image URLs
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
Use the **Upload & view Excel data** section on the homepage. Choose an `.xlsx`, `.xls`, or `.csv` file to preview the first 500 data rows and 30 columns, and switch between worksheets. The spreadsheet is parsed in the browser; it is not sent to the Node.js server. Embedded photos in `.xlsx` files are extracted from worksheet drawings and shown against their anchored rows. For `.csv` and legacy `.xls`, add an `Image URL` (or `Photo`, `Picture`, `Product Image`) column containing a direct `https://` image link. SheetJS and JSZip are loaded from CDNs, so an internet connection is required for spreadsheet and embedded-image parsing.

## Excel import and photo export

Open the **Upload & view Excel data** section on the home page and select an `.xlsx`, `.xls`, or `.csv` file. The preview supports common Chinese column headings, embedded `.xlsx` drawing images, WPS/Kingsoft `DISPIMG` images when the workbook contains the standard `xl/cellimages.xml` mapping, and image URL columns.

After the preview loads, select **DOWNLOAD ENGLISH + PHOTOS** to export an `.xlsx` workbook. Supported Chinese column headings are converted to English, and extracted embedded photos are placed on their matching product rows. The original product values are preserved; product names and descriptions are not automatically machine-translated. For URL-only images, the URL remains in the workbook; embedding a remote image may be blocked by that image host's browser CORS policy.

The spreadsheet is processed locally in the browser. Excel export requires an internet connection to load the ExcelJS browser library from its CDN.
