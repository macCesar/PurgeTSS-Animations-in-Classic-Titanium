# PurgeTSS Animations in Classic Titanium

Everyone knows PurgeTSS is meant for Alloy, and that is still true for the big stuff: utility classes, purging, and the whole workflow around it. What a lot of people miss is that the CommonJS **animation module** that ships with PurgeTSS works perfectly fine in **Classic Titanium** too.

## Description

This repo is a straightforward demo of that idea. It runs `purgetss.ui.js` inside a Classic app (no Alloy) and shows interactive animations that flip between `open` and `close`. If you want PurgeTSS-style animations without switching your project to Alloy, this is the reference.

For more examples and deeper usage, [check the official docs](https://purgetss.com/docs/animation-module/introduction)

## Preview

<div align="center">
  <img src="./Resources/assets/images/complex-animations.gif" />
</div>

***\* low framerate gif***

## Features

- Dual-state animations (`open` / `close`)
- Flexible animation configuration (duration, colors, sizes, opacity)
- Debug logging
- Animate single views or arrays of views
- Callbacks on animation completion
- Autoreverse support

## Tech Stack

- **Titanium SDK**: 13.1.1.GA
- **Platforms**: iOS and Android
- **Architecture**: Classic (No Alloy)
- **Module**: PurgeTSS Animation (`purgetss.ui.js` v7.2.7)

## Project Structure

```
Test Animation UI/
├── Resources/
│   ├── app.js              # App entry point
│   ├── lib/
│   │   └── purgetss.ui.js  # PurgeTSS animation module
│   ├── android/            # Android-specific resources
│   ├── iphone/             # iOS-specific resources
│   └── assets/             # Media assets
├── build/                  # Build artifacts
├── tiapp.xml               # App configuration
└── README.md               # This file
```

## Module Location

The module file must live at `Resources/lib/purgetss.ui.js` and is required like this:

```javascript
const purgetssUI = require('lib/purgetss.ui')

```

## Full Example (app.js)

```javascript
const purgetssUI = require('lib/purgetss.ui')

const win = Ti.UI.createWindow({
  keepScreenOn: true,
  extendSafeArea: false,
  backgroundColor: '#ffffff'
})

// Animations (Classic + purgetss.ui.js)
const changeWidth = purgetssUI.createAnimation({
  debug: true,
  id: 'changeWidth',
  animationProperties: {
    open: { width: '91.666667%' },
    close: { width: 112 }
  }
})

const changeColor = purgetssUI.createAnimation({
  debug: true,
  id: 'changeColor',
  animationProperties: {
    open: { backgroundColor: '#a855f7' },
    close: { backgroundColor: '#1d4ed8' }
  }
})

const changeTransparency = purgetssUI.createAnimation({
  id: 'changeTransparency',
  animationProperties: {
    open: {
      top: null,
      opacity: 0.5,
      duration: 150,
      width: '83.333334%',
      height: '91.666667%'
    },
    close: {
      top: 0,
      width: 56,
      opacity: 1,
      height: 56,
      duration: 300
    }
  }
})

const changeRetweet = purgetssUI.createAnimation({
  id: 'changeRetweet',
  animationProperties: {
    open: { duration: 200, bottom: -64 },
    close: { duration: 150, bottom: -208 }
  }
})

// UI
const container = Ti.UI.createView({
  top: 0,
  layout: 'vertical'
})

const btnSquares = Ti.UI.createButton({
  width: 192,
  borderRadius: 8,
  title: '3 Squares',
  color: '#faf5ff',
  top: (OS_IOS ? 64 : 4),
  backgroundColor: '#a855f7'
})

const btnToggle = Ti.UI.createButton({
  top: 8,
  width: 192,
  borderRadius: 8,
  color: '#faf5ff',
  title: 'Toggle Colors',
  backgroundColor: '#a855f7'
})

const btnRetweet = Ti.UI.createButton({
  top: 8,
  width: 192,
  borderRadius: 8,
  color: '#faf5ff',
  title: 'Toggle Re-Tweet',
  backgroundColor: '#a855f7'
})

const squaresView = Ti.UI.createView({
  top: 40,
  width: Ti.UI.FILL,
  layout: 'vertical'
})

function makeBlueSquare(extraTop) {
  return Ti.UI.createView({
    width: 112,
    height: 112,
    top: extraTop,
    borderRadius: 12,
    backgroundColor: '#1d4ed8'
  })
}

squaresView.add(makeBlueSquare(0))
squaresView.add(makeBlueSquare(16))
squaresView.add(makeBlueSquare(16))

const blueSquareView = Ti.UI.createView({
  top: 0,
  width: 56,
  height: 56,
  borderRadius: 12,
  backgroundColor: '#3b82f6'
})

const retweetView = Ti.UI.createView({
  height: 192,
  bottom: -208,
  borderRadius: 16,
  width: Ti.UI.FILL,
  layout: 'vertical',
  backgroundColor: '#1f2937'
})

retweetView.add(Ti.UI.createView({
  top: 16,
  height: 4,
  width: 32,
  backgroundColor: '#334155'
}))

function makeRetweetRow(iconText, labelText) {
  const row = Ti.UI.createView({
    top: 16,
    left: 16,
    right: 16,
    layout: 'horizontal',
  })

  row.add(Ti.UI.createLabel({
    width: 28,
    text: iconText,
    color: '#94a3b8',
    textAlign: 'center',
    font: { fontSize: 20 }
  }))

  row.add(Ti.UI.createLabel({
    left: 8,
    text: labelText,
    color: '#ffffff',
    font: { fontSize: 20 }
  }))

  return row
}

retweetView.add(makeRetweetRow('RT', 'Re-Tweet'))
retweetView.add(makeRetweetRow('QT', 'Quote Tweet'))

// Events
function transparencyFn() {
  changeTransparency.play(blueSquareView)
}

function toggleFn() {
  changeColor.toggle(squaresView.children)
}

function squaresFn() {
  changeWidth.play(squaresView.children)
}

function retweetFn() {
  changeRetweet.play(retweetView)
}

btnSquares.addEventListener('click', squaresFn)
btnToggle.addEventListener('click', toggleFn)
btnRetweet.addEventListener('click', retweetFn)
blueSquareView.addEventListener('click', transparencyFn)
retweetView.addEventListener('click', retweetFn)

// Mount
container.add(btnSquares)
container.add(btnToggle)
container.add(btnRetweet)
container.add(squaresView)

win.add(container)
win.add(blueSquareView)
win.add(retweetView)

win.open()
```

## Animation Module API

### `createAnimation(args)`

Creates a new animation instance.

**Args:**
- `debug` (Boolean): Enables debug logging
- `id` (String): Optional ID for debugging logs
- `transform` (Matrix2D): Transformation matrix
- `delay` (Number): Delay between animations on arrays
- `autoreverse` (Boolean): Auto reverse after animation
- `anchorPoint`, `rotate`, `scale`: Transformation helpers
- `animationProperties` (Object): `open`/`close` animation state config

### `.play(views, callback)`

Plays the animation and toggles between `open` and `close`.

### `.apply(views, callback)`

Applies the animation properties immediately (no animation).

### Other Useful Methods

- `.draggable(views)`
- `.toggle(views, callback)`
- `.open(views, callback)`
- `.close(views, callback)`

## Supported Animation Properties

- `opacity`
- `duration`
- `borderRadius`
- `backgroundColor`
- `width` / `height`
- All standard Titanium animation properties

## Installation

1. Install PurgeTSS CLI globally:

```bash
npm i -g purgetss
```

2. Install the PurgeTSS animation module into the project:

```bash
purgetss module
# or
purgetss m
```

This creates `Resources/lib/purgetss.ui.js`.

3. Clone or download the project
4. Open it in your preferred IDE
5. Ensure Titanium SDK 13.1.1.GA is installed
6. Build and run:

```bash
# iOS Simulator
ti build -p ios

# Android Emulator
ti build -p android

# Physical device
ti build -p ios --device-id <device-id>
```

## Project Info

- **ID**: com.codigomovil.TestAnimationUI
- **Version**: 1.0
- **Publisher**: Código Móvil
- **URL**: https://www.codigomovil.mx/
- **Supported Orientations**:
  - iPhone: Portrait
  - iPad: Portrait, Portrait Upside Down, Landscape Left, Landscape Right

## License

This project uses Titanium SDK, licensed under Apache License 2.0.

## Related Links

- https://docs.appcelerator.com/platform/latest/
- https://purgetss.com/
- https://www.codigomovil.mx/

---

Note: This is a demo project for testing the PurgeTSS animation module in Classic Titanium SDK apps. It is not intended for production use without proper testing.
