# CampusDash

Campus print, forms, affidavit and stationery ordering prototype (front-end demo). Shops, items and prices are sample data.
File upload and affidavit signing are NOT implemented: the file picker only records a name, and affidavits need an in-person visit to a notary.
Cart and orders are saved only in the browser (localStorage). No login or server yet.

## Run locally
- Open `index.html` in Chrome, or in VS Code use the "Live Server" extension: right-click `index.html` > Open with Live Server.
- Or copy this folder to `C:\xampp\htdocs\campusdash` and open http://localhost/campusdash/

## Folder structure
- `index.html` and other `.html` pages
- `style.css`, `dash.css` - design and layout
- `data.js` - sample shops, items, locations, delivery fee
- `app.js` - cart, checkout and order logic

## Publish on GitHub Pages
Repo Settings > Pages > Source: "Deploy from a branch" > Branch: main, folder: / (root) > Save.
Site URL: https://YOUR-USERNAME.github.io/campusdash/

## Status
Working: browsing, search, cart, COD checkout form, order history, cancel (Placed only).
Demo only: order status button. Not built: login, roles, database, payments, live tracking.

## Demo dashboards (front-end only)
Open `login.html`. Pages: `shop.html`, `delivery.html`, `admin.html`. There is no real login. Orders placed on the student page appear in the dashboards (same browser, via localStorage). Use "Add sample orders" for demo data and "Reset demo data" to clear.
