# Icon Generation Guide for CV666

## Required Icon Sizes for PWA

To make your PWA work properly, create these icon sizes from your logo:

### **Android/Chrome Icons**

- 72x72px
- 96x96px
- 128x128px
- 144x144px
- 152x152px
- 192x192px (required)
- 384x384px
- 512x512px (required)

### **iOS/Apple Icons**

- 180x180px (iPhone)
- 152x152px (iPad)
- 144x144px (iPad)

### **Favicon**

- 16x16px
- 32x32px
- fav-icon.png (already have)

---

## How to Generate Icons

### **Option 1: Online Tools (Easiest)**

**1. PWA Asset Generator**

- Website: https://www.pwabuilder.com/imageGenerator
- Upload your logo (min 512x512px)
- Download all sizes automatically

**2. RealFaviconGenerator**

- Website: https://realfavicongenerator.net/
- Upload logo
- Customize for all platforms
- Download package

**3. Favicon.io**

- Website: https://favicon.io/favicon-converter/
- Upload image
- Generate all sizes

### **Option 2: Using Photoshop/GIMP**

1. Open your logo
2. For each size:
   - Image → Image Size
   - Set dimensions (e.g., 192x192)
   - Export as PNG
   - Name: icon-192x192.png

### **Option 3: Using ImageMagick (Command Line)**

```bash
# Install ImageMagick first
# Then run for each size:

convert logo.png -resize 72x72 icon-72x72.png
convert logo.png -resize 96x96 icon-96x96.png
convert logo.png -resize 128x128 icon-128x128.png
convert logo.png -resize 144x144 icon-144x144.png
convert logo.png -resize 152x152 icon-152x152.png
convert logo.png -resize 192x192 icon-192x192.png
convert logo.png -resize 384x384 icon-384x384.png
convert logo.png -resize 512x512 icon-512x512.png
```

---

## File Structure

Place all icons in the `/images/` folder:

```
/images/
  ├── icon-72x72.png
  ├── icon-96x96.png
  ├── icon-128x128.png
  ├── icon-144x144.png
  ├── icon-152x152.png
  ├── icon-192x192.png
  ├── icon-384x384.png
  ├── icon-512x512.png
  ├── fav-icon.png (16x16 or 32x32)
  └── logo.png (your main logo)
```

---

## Icon Design Tips

1. **Square Format**: Icons should be square (1:1 ratio)
2. **No Text**: Avoid small text, it won't be readable
3. **Padding**: Add 10-15% padding around your logo
4. **Background**: Use solid color or transparent
5. **Format**: PNG with transparency preferred
6. **Colors**: Use brand colors (#FFD700 gold for CV666)

---

## Quick Icon Template (CV666)

If you want to create icons quickly, use this simple design:

**Background**: #050b14 (dark blue)
**Logo/Text**: CV666 in gold (#FFD700)
**Shape**: Square with rounded corners

Example CSS for creating icon background:

```css
background: linear-gradient(135deg, #050b14 0%, #0f172a 100%);
color: #ffd700;
font-weight: 900;
border-radius: 20%;
```

---

## Screenshot Requirements (for manifest.json)

Also create 2 screenshots for app stores:

**Size**: 540x720px (portrait)
**Content**:

- screenshot1.png - Homepage view
- screenshot2.png - Games section view

---

## Testing Icons

After generating, test on:

- Chrome DevTools → Application → Manifest
- https://manifest-validator.appspot.com/
- Install PWA on mobile to check appearance

---

## Alternative: Use Current fav-icon

If you can't create all sizes now, you can temporarily use your existing fav-icon.png for all sizes (it will work but not look perfect).

Just copy fav-icon.png and rename to all required sizes.
