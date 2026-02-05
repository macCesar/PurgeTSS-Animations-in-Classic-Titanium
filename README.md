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
- Modular architecture with factory functions
- Memory leak prevention with proper cleanup

## Tech Stack

- **Titanium SDK**: 13.1.1.GA
- **Platforms**: iOS and Android
- **Architecture**: Classic (No Alloy)
- **Module**: PurgeTSS Animation (`purgetss.ui.js` v7.2.7)

## Project Structure

```
Resources/
├── app.js                  # App entry point (clean, modular)
├── lib/
│   ├── purgetss.ui.js      # PurgeTSS animation module
│   └── animations.js       # Animation definitions
├── ui/
│   └── components.js       # UI factory functions & colors
├── assets/
│   └── images/             # Media assets
├── android/                # Android-specific resources
└── iphone/                 # iOS-specific resources
```

## Module Location

The PurgeTSS module file lives at `Resources/lib/purgetss.ui.js`. The refactored app uses modular imports:

```javascript
const animations = require('lib/animations')
const ui = require('ui/components')
```

## Full Example (app.js)

```javascript
// PurgeTSS Animations Demo - Classic Titanium
// Refactorizado para mejor organización y mantenibilidad

const animations = require('lib/animations')
const ui = require('ui/components')

// Window principal
const win = Ti.UI.createWindow({
  keepScreenOn: true,
  extendSafeArea: false,
  backgroundColor: ui.colors.white
})

// Contenedor principal
const container = Ti.UI.createView({
  top: 0,
  layout: 'vertical'
})

// Botones
const btnSquares = ui.createPurpleButton({ top: 64, title: '3 Squares' })
const btnToggle = ui.createPurpleButton({ title: 'Toggle Colors' })
const btnRetweet = ui.createPurpleButton({ title: 'Toggle Re-Tweet' })

// Componentes animables
const squaresView = ui.createSquaresContainer()
const blueSquareView = ui.createSmallBlueSquare({ top: 0 })
const retweetView = ui.createRetweetSheet()

// Event handlers
function squaresFn() {
  animations.changeWidth.play(squaresView.children)
}

function toggleFn() {
  animations.changeColor.toggle(squaresView.children)
}

function transparencyFn() {
  animations.changeTransparency.play(blueSquareView)
}

function retweetFn() {
  animations.changeRetweet.play(retweetView)
}

// Bind events
btnSquares.addEventListener('click', squaresFn)
btnToggle.addEventListener('click', toggleFn)
btnRetweet.addEventListener('click', retweetFn)
blueSquareView.addEventListener('click', transparencyFn)
retweetView.addEventListener('click', retweetFn)

// Mount UI
container.add(btnSquares)
container.add(btnToggle)
container.add(btnRetweet)
container.add(squaresView)

win.add(container)
win.add(blueSquareView)
win.add(retweetView)

// Cleanup - previene memory leaks
win.addEventListener('close', function cleanup() {
  btnSquares.removeEventListener('click', squaresFn)
  btnToggle.removeEventListener('click', toggleFn)
  btnRetweet.removeEventListener('click', retweetFn)
  blueSquareView.removeEventListener('click', transparencyFn)
  retweetView.removeEventListener('click', retweetFn)
  win.removeEventListener('close', cleanup)
})

win.open()
```

## Animations Module (lib/animations.js)

Pre-configured animations exported for reuse:

```javascript
const purgetssUI = require('lib/purgetss.ui')

// Animación: Cambiar ancho de los squares
exports.changeWidth = purgetssUI.createAnimation({
  debug: true,
  id: 'changeWidth',
  animationProperties: {
    open: { width: '91.666667%' },
    close: { width: 112 }
  }
})

// Animación: Cambiar color (azul ↔ púrpura)
exports.changeColor = purgetssUI.createAnimation({
  debug: true,
  id: 'changeColor',
  animationProperties: {
    open: { backgroundColor: '#a855f7' },
    close: { backgroundColor: '#1d4ed8' }
  }
})

// Animación: Cambiar transparencia y tamaño
exports.changeTransparency = purgetssUI.createAnimation({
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

// Animación: Bottom sheet de retweet
exports.changeRetweet = purgetssUI.createAnimation({
  id: 'changeRetweet',
  animationProperties: {
    open: { duration: 200, bottom: -64 },
    close: { duration: 150, bottom: -208 }
  }
})
```

## UI Components Module (ui/components.js)

Factory functions for consistent UI creation:

```javascript
// Colores de la app
const colors = {
  purple: '#a855f7',
  purpleLight: '#faf5ff',
  blue: '#1d4ed8',
  blueLight: '#3b82f6',
  gray: '#1f2937',
  grayMedium: '#334155',
  grayLight: '#94a3b8',
  white: '#ffffff'
}

exports.colors = colors

// Factory: Botón púrpura estándar
exports.createPurpleButton = function(options) {
  return Ti.UI.createButton({
    top: options.top || 8,
    width: 192,
    borderRadius: 8,
    color: colors.purpleLight,
    title: options.title,
    backgroundColor: colors.purple
  })
}

// Factory: Square azul para animaciones
exports.createBlueSquare = function(options) {
  return Ti.UI.createView({
    width: options.width || 112,
    height: options.height || 112,
    top: options.top || 0,
    borderRadius: 12,
    backgroundColor: colors.blue
  })
}

// ... más factories disponibles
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

- **ID**: mx.codigomovil.PurgeTSSAnimationsinClassicTitanium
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
