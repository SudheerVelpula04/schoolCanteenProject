ST JOSEPH'S HIGH SCHOOL CANTEEN — DEMO WEBSITE

HOW TO RUN
1. Extract the ZIP file.
2. Open the st_josephs_canteen folder.
3. Double-click index.html, or open it in Chrome/Edge.
4. Internet is needed to load the remote product photos and Google Font. The shop itself runs in the browser.

FEATURES
- Responsive school canteen storefront
- Snacks, drinks and stationery categories
- Product search
- Add to cart and quantity controls
- Student name, class, section and pickup-time checkout
- Order confirmation
- Saved cart and orders using browser Local Storage
- Saved orders panel on the same browser/device

IMPORTANT LIMITATIONS
- This is a front-end demo. There is no server, online payment, live inventory, login or shared order dashboard.
- Local Storage is only on the same browser/device. If a student orders on one computer, the canteen on another computer will NOT see that order.
- Browser data can be cleared. Do not use this as the school's real order/payment system without a secure backend.
- Prices and products are sample data. Edit the products array in js/app.js before using it.
- Check food ingredients, allergens, hygiene and school permissions before offering products to children.
- Product images are remote sample photos from Unsplash. Replace them with photos of the actual products for a real school store.

EDIT PRODUCTS
Open js/app.js and edit the products array near the top. Each product has:
id, name, category, price, desc, tag, image.

LOCAL STORAGE KEYS
sjhc_cart_v1  — cart contents
sjhc_orders_v1 — saved orders
