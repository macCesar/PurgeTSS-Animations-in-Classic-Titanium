// PurgeTSS Animations Demo - Classic Titanium
// Refactored for better organization and maintainability

const animations = require('lib/animations')
const ui = require('ui/components')

// Main window
const win = Ti.UI.createWindow({
  keepScreenOn: true,
  extendSafeArea: false,
  backgroundColor: ui.colors.white
})

// Main container
const container = Ti.UI.createView({
  top: 0,
  layout: 'vertical'
})

// Buttons
const btnSquares = ui.createPurpleButton({ top: 64, title: '3 Squares' })
const btnToggle = ui.createPurpleButton({ title: 'Toggle Colors' })
const btnRetweet = ui.createPurpleButton({ title: 'Toggle Re-Tweet' })

// Animatable components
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

// Cleanup - prevents memory leaks
win.addEventListener('close', function cleanup() {
  btnSquares.removeEventListener('click', squaresFn)
  btnToggle.removeEventListener('click', toggleFn)
  btnRetweet.removeEventListener('click', retweetFn)
  blueSquareView.removeEventListener('click', transparencyFn)
  retweetView.removeEventListener('click', retweetFn)
  win.removeEventListener('close', cleanup)
})

win.open()
