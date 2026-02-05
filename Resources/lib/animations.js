// Animation definitions for the demo
// Separated from app.js for better organization

const purgetssUI = require('lib/purgetss.ui')

// Animation: Change squares width
exports.changeWidth = purgetssUI.createAnimation({
  debug: true,
  id: 'changeWidth',
  animationProperties: {
    open: { width: '91.666667%' },
    close: { width: 112 }
  }
})

// Animation: Toggle color (blue ↔ purple)
exports.changeColor = purgetssUI.createAnimation({
  debug: true,
  id: 'changeColor',
  animationProperties: {
    open: { backgroundColor: '#a855f7' },
    close: { backgroundColor: '#1d4ed8' }
  }
})

// Animation: Change transparency and size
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

// Animation: Retweet bottom sheet
exports.changeRetweet = purgetssUI.createAnimation({
  id: 'changeRetweet',
  animationProperties: {
    open: { duration: 200, bottom: -64 },
    close: { duration: 150, bottom: -208 }
  }
})
