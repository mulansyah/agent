# Instagram 03 — Feed Dimensions & Safe Zones

```text
Module:             instagram/feed_dimensions.md
Layer:              Instagram Design System
Load Priority:      Always (Design Baseline)
Related Modules:    instagram_feed_system.md, layout_composition.md
```

---

## 1. Format Specification Table

| Format | Target Pixels | Aspect Ratio | Orientation | When to Use |
| :--- | :--- | :--- | :--- | :--- |
| **Default Feed Portrait** | **1080 × 1350 px** | **4:5** | Portrait | **Mandatory default for all Instagram Feed requests.** Maximizes mobile screen presence. |
| **Square Feed (On Request)** | 1080 × 1080 px | 1:1 | Square | Only when explicitly requested or matching a strict square grid campaign. |
| **Landscape Feed (On Request)** | 1080 × 566 px | 1.91:1 | Landscape | Only when explicitly requested for wide panoramic architecture or cinema frames. |
| **Carousel Slides** | 1080 × 1350 px each | 4:5 | Portrait | All slides in one carousel must share identical dimensions (no mixing ratios). |

> **Image-Generation Model Note:** Some image-generation engines accept exact aspect ratios (`4:5`) while others map to closest supported portrait presets (e.g., `3:4` or `1024 × 1280` / `1024 × 1536`). Always request `4:5` portrait (`1080 × 1350`) explicitly, and when a model only supports `3:4` or `2:3`, keep outer safe margins generous so the image crops cleanly to `4:5` without cutting subjects or text.

---

## 2. 4:5 Portrait Safe-Zone Map (1080 × 1350 px)

```text
+--------------------------------------------------+ y = 0
|                 TOP MARGIN (90 px)               |  Keep clear of headlines;
|  +--------------------------------------------+  |  y = 90 (also watch carousel pill top-right)
|  |         UPPER HEADER / KICKER ZONE         |  |  y = 90..220
|  |                                            |  |
|  |  [--- 72 px ---]          [--- 72 px ---]  |  |
|  |          CENTRAL 1:1 SAFE WINDOW           |  |  y = 135..1215
|  |    Keep hero product & headline inside     |  |  safe for both 4:5 feed and
|  |    this central vertical band so crops     |  |  square/portrait profile grids
|  |          never slice key content           |  |
|  |                                            |  |
|  |         LOWER CTA / HANDLE ZONE            |  |  y = 1130..1260
|  +--------------------------------------------+  |  y = 1260
|               BOTTOM MARGIN (90 px)              |
+--------------------------------------------------+ y = 1350
x = 0    x = 72                        x = 1008    x = 1080
```

### Key Margin Rules
- **Minimum Outer Margin:** `72 px` left/right (~6.7% width), `90 px` top/bottom (~6.7% height).
- **Carousel Indicator Clearance:** Reserve top-right `140 × 100 px` zone free of crucial text on multi-slide carousels so Instagram's `1/5` overlay never hides copy.
- **Full-Bleed Photography:** Photographs may bleed edge-to-edge to `0..1080 / 0..1350`, while all **text, logos, handles, and critical hardware edges** stay inside the safe margins.

---

## 3. Resolution & Export Guidance

- Aim for the **highest practical resolution** supported by the active generation tool.
- Avoid artificial sharpening halos or noisy film grain patterns that degrade under Instagram JPEG compression.
- Maintain balanced tonal dynamic range so deep shadows hold subtle detail instead of crushing to banded black blocks.
