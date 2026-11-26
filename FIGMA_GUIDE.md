# Figma Design and Prototype Guide: Wanderly Travel Website

Follow this in order. It takes about 30 to 40 minutes. Make a free account at figma.com, then click **New design file** and name it `Wanderly Travel Website`.

## 1. Set up styles (3 min)

**Colors** (create as Local styles: right panel > Fill > style icon > +)
| Name | Hex |
|---|---|
| Brand | #0D9488 |
| Brand Dark | #0F766E |
| Accent | #F59E0B |
| Ink | #0F172A |
| Light | #F8F9FA |

**Font:** Poppins (Regular 400, Medium 500, Bold 700).
Text styles: H1 48 Bold, H2 32 Bold, H3 20 Medium, Body 16 Regular, Small 14 Regular.

## 2. Create 4 desktop frames (shortcut: press `F`, choose Desktop 1440 x 1024)

Name the frames exactly: `1 Home`, `2 Destinations`, `3 Trips`, `4 Contact`.
Optional: add `5 Booking Modal` as a fifth frame (or an overlay).

## 3. Build the shared Navbar once, reuse everywhere

1. Rectangle 1440 x 70, fill Ink.
2. Logo text "Wanderly" (Poppins Bold 22, white; "ly" in Accent).
3. Links: Home, Destinations, Trips, Contact (Body, white), spacing 32.
4. "Book Now" button: 110 x 40, radius 8, fill Brand, white text.
5. Select all, press `Ctrl+Alt+K` (Create component), name it `Navbar`.
6. Copy the component into all 4 frames, aligned to the top.

Do the same for **Footer** (1440 x 220, Ink, 3 columns: about, quick links, contact) and a **Destination Card** component (360 x 400: image 360 x 210, tag chip, title, one line text, price, Details button, radius 16, soft shadow).

## 4. Frame contents

**1 Home**
- Hero (1440 x 640): background travel photo with 55% dark overlay, H1 "Explore the world, one trip at a time", paragraph, two buttons ("Explore Destinations" Brand, "View Trips" outline white).
- Search bar (white, radius 16): input "Where do you want to go?", dropdown "Any type", Search button.
- "Popular Destinations": 3 Destination Card instances (Bali, Agra, Swiss Alps) + "See all destinations" button.
- "Why travel with Wanderly": 3 icon circles (Best Prices, Curated Itineraries, 24/7 Support).
- CTA banner (Brand gradient, radius 24): "Ready for your next getaway?" + "Browse Trips" button.
- Footer component.

**2 Destinations**
- Page header band (Brand to Ink gradient) with H1 "Destinations".
- Filter chips: All, Beach, Mountain, City, Culture (All active = Brand fill).
- Grid of 6 Destination Cards (3 columns x 2 rows, gap 24): Bali, Agra, Swiss Alps, Paris, Tokyo, Goa.
- Footer.

**3 Trips**
- Header band "Trip Packages".
- 6 trip cards: image, title, duration, 3 bullet inclusions, price, "Book Now" button.
- Footer.

**4 Contact**
- Header band "Contact Us".
- Left: form (Name, Email, Interested in, Message, Send Message button). Right: info box (address, email, phone, hours).
- Footer.

**Images:** use free photos from unsplash.com (or install the Unsplash plugin: Plugins > Unsplash). Drag onto a rectangle to fill.

## 5. Prototype navigation (the part to demo)

Switch the right panel to the **Prototype** tab.

| From (select layer) | Trigger | Action | Destination | Animation |
|---|---|---|---|---|
| Navbar "Home" link | On click | Navigate to | 1 Home | Smart animate, 300 ms |
| Navbar "Destinations" link | On click | Navigate to | 2 Destinations | Smart animate, 300 ms |
| Navbar "Trips" link | On click | Navigate to | 3 Trips | Smart animate, 300 ms |
| Navbar "Contact" link | On click | Navigate to | 4 Contact | Smart animate, 300 ms |
| Navbar "Book Now" | On click | Navigate to | 3 Trips | Dissolve |
| Home "Explore Destinations" | On click | Navigate to | 2 Destinations | Move in, left |
| Home "View Trips" and "Browse Trips" | On click | Navigate to | 3 Trips | Move in, left |
| Home / Destination card "Details" | On click | Navigate to | 2 Destinations | Dissolve |
| Trips "Book Now" buttons | On click | Open overlay | 5 Booking Modal | Move in, bottom |
| Modal close "x" | On click | Close overlay | n/a | n/a |
| Logo (all frames) | On click | Navigate to | 1 Home | Dissolve |

Tip: because Navbar is a component, set the links on the **main component** once and every copy inherits the interactions.

Optional extras: hover state on cards (add Variant "Hover" with a lifted shadow, trigger "While hovering", Smart animate); filter chips toggling active state with variants.

Set the **starting frame**: select `1 Home`, in the Prototype tab click the play button next to the frame name, or add a Flow starting point.

## 6. Present and demonstrate

1. Click the **Present** button (top right, play icon) or press `Ctrl+Alt+Enter`.
2. Click through: Home > Explore Destinations > Trips > Book Now (modal) > close > Contact > logo back to Home.
3. Click **Share prototype** and set access to "Anyone with the link can view". Copy that link and put it in your README and submission.
4. For a video demo: screen record (Win+Alt+R on Windows, or OBS) while presenting.

## 7. Export for the repo

Select each frame > Export (right panel) > PNG 1x > Export. Save as:
`1-home.png`, `2-destinations.png`, `3-trips.png`, `4-contact.png` and place them in the repo folder `figma/`.
Also export the file as `File > Save local copy` (.fig) into `figma/wanderly.fig` if you want it in GitHub.

## 8. 60 second demo script

"This is Wanderly, a travel website to explore destinations and trips. Here is the Home page with a hero, search, popular destinations and a call to action. From the navbar I can go to Destinations, where I filter by type and open details. In Trips, each package has a Book Now button that opens a booking form. Contact has a message form. The logo returns me home. Next I will run the same design built in HTML and Bootstrap."
