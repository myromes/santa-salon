# Santa's North Pole Salon ✨

A kid-friendly, touch- and mouse-friendly festive Santa styling game built with HTML5 Canvas, modern CSS, and vanilla JavaScript.

## Features
- **Interactive Grooming Tools:** Scissors (with falling hair clippings), Electric Trimmers (stubble), Safety Razor (with foaming bubbles), Magic Grow Potion, Color Spray (swatches, Rainbow Magic, and Any Color picker), and Blow Dryer.
- **16 Live Styles:** 8 Hairstyles and 8 Beard Styles with 5-segment tapered hair physics.
- **Accessories & Eraser:** Wearable hats, glasses, and neckwear, 12 placeable holiday stickers/ornaments, and a dedicated Accessory Eraser tool.
- **Selfie Photo Booth:** 6 switchable North Pole backdrops, animated snowfall, synthesized Web Audio sound effects, Undo/Reset, and one-click Polaroid PNG download.

## Private usage totals

Open [Santa Salon in Cloudflare D1](https://dash.cloudflare.com/7988fa4dee3209f1eab8e2f7b285c82d/workers/d1/databases/397373fc-0d10-452d-ba68-c01255821471/studio) and select the daily_usage table. For the current UTC day and previous six days, run this in the database console.

```sql
SELECT * FROM last_7_days;
```

Each page load counts once in opens. Each feature counts at most once per load.
Played counts styling actions, scene changes and Surprise. A selfie counts after
the local gallery accepts it. Downloads count download clicks including fallbacks.
Native shares count resolved share sheets, which cannot confirm delivery.
Play and selfie percentages use opens as the denominator. Counts are estimates.
Reloads, automation, blocked requests and visits spanning UTC midnight affect them.

Only fixed counter names are sent, batched briefly and flushed when hidden.
No analytics cookies, persistent identifiers, images, or individual activity
records are stored by this feature. DNT and Global Privacy Control disable it.
The endpoint is write-only. Production totals are private to Cloudflare account
members with database access. Use Node 24 to run `node usage.test.mjs` locally.
