/* ==========================================================================
   Tube carousel
   Images live in labels/. Only "src" is required.
   "name", "store", and "type" (Sativa / Indica / Hybrid) show as the caption.
   "bg" is the photo's own background color, so the crop blends into the slide.

   To cut a lineup photo of several tubes into one image per tube:
     node tools/split-tubes.js "path/to/photo.png" 3
   It writes photo-1.png, photo-2.png, ... into this folder and prints each
   crop's background color.
   ========================================================================== */
window.TUBE_LABELS = [
  { src: "labels/sticky-fingers-1.png",   name: "Sticky Fingers", store: "Dead Flowers Dispensary", bg: "#0a0a0a" },
  { src: "labels/pocket-rockets-casino.png", name: "Pocket Rockets",                                   bg: "#f1f0f3" },
  { src: "labels/kayak.png",              name: "Kayak",                                            bg: "#cfced6" },
  { src: "labels/pocket-rockets-2.png",   name: "Pocket Rockets", store: "Navy",                    bg: "#fefefe" },
  { src: "labels/rain-forest.png",        name: "Rain Forest",                                      bg: "#f1f0f3" },
  { src: "labels/aw-certified-1.png",     name: "aW Certified",                                     bg: "#000000" },
  { src: "labels/jackz-and-jillz.png",    name: "Jackz and Jillz",                                  bg: "#e5e3e5" },
  { src: "labels/og-hydro.png",          name: "OG Hydro",                                         bg: "#f1f0f3" },
  { src: "labels/rolling-stoned-1.png",   name: "Rolling Stoned", store: "Dead Flowers Dispensary", bg: "#0a0909" },
  { src: "labels/cosmic-crush.png",       name: "Cosmic Crush",                                     bg: "#f1f0f3" },
  { src: "labels/pocket-rockets-1.png",   name: "Pocket Rockets", store: "Black",                   bg: "#fefefe" },
  { src: "labels/mosaic.png",             name: "Mosaic",                                           bg: "#e9e1e3" },
  { src: "labels/pocket-rockets-3.png",   name: "Pocket Rockets", store: "Cream",                   bg: "#fefefe" },
  { src: "labels/foliage-1.png",          name: "Foliage",        store: "Cream",                   bg: "#fefefe" },
  { src: "labels/foliage-2.png",          name: "Foliage",        store: "Plum",                    bg: "#fefefe" },
  { src: "labels/foliage-3.png",          name: "Foliage",        store: "Green",                   bg: "#fefefe" },
  { src: "labels/foliage-4.png",          name: "Foliage",        store: "Gold",                    bg: "#fefefe" }
];
