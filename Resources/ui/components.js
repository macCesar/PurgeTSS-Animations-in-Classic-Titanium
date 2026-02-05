// Factory functions for UI components
// Centralized for reusability and consistency

// App colors
const colors = {
  blue: '#1d4ed8',
  blueLight: '#3b82f6',
  gray: '#1f2937',
  grayLight: '#94a3b8',
  grayMedium: '#334155',
  purple: '#a855f7',
  purpleLight: '#faf5ff',
  white: '#ffffff'
}

exports.colors = colors

// Factory: Standard purple button
exports.createPurpleButton = function (options) {
  return Ti.UI.createButton({
    width: 192,
    borderRadius: 8,
    title: options.title,
    top: options.top || 8,
    color: colors.purpleLight,
    backgroundColor: colors.purple
  })
}

// Factory: Blue square for animations
exports.createBlueSquare = function (options) {
  return Ti.UI.createView({
    borderRadius: 12,
    top: options.top || 0,
    width: options.width || 112,
    backgroundColor: colors.blue,
    height: options.height || 112
  })
}

// Factory: Small blue square (for transparency animation)
exports.createSmallBlueSquare = function (options) {
  return Ti.UI.createView({
    width: 56,
    height: 56,
    borderRadius: 12,
    top: options.top || 0,
    backgroundColor: colors.blueLight
  })
}

// Factory: Row for the retweet bottom sheet
exports.createRetweetRow = function (iconText, labelText) {
  const row = Ti.UI.createView({
    top: 16,
    left: 16,
    right: 16,
    layout: 'horizontal'
  })

  row.add(Ti.UI.createLabel({
    width: 28,
    text: iconText,
    textAlign: 'center',
    font: { fontSize: 20 },
    color: colors.grayLight
  }))

  row.add(Ti.UI.createLabel({
    left: 8,
    text: labelText,
    color: colors.white,
    font: { fontSize: 20 }
  }))

  return row
}

// Factory: Retweet bottom sheet
exports.createRetweetSheet = function () {
  const sheet = Ti.UI.createView({
    height: 192,
    bottom: -208,
    borderRadius: 16,
    width: Ti.UI.FILL,
    layout: 'vertical',
    backgroundColor: colors.gray
  })

  // Handle bar
  sheet.add(Ti.UI.createView({
    top: 16,
    height: 4,
    width: 32,
    backgroundColor: colors.grayMedium
  }))

  // Options
  sheet.add(exports.createRetweetRow('RT', 'Re-Tweet'))
  sheet.add(exports.createRetweetRow('QT', 'Quote Tweet'))

  return sheet
}

// Factory: Squares container
exports.createSquaresContainer = function () {
  const container = Ti.UI.createView({
    top: 40,
    width: Ti.UI.FILL,
    layout: 'vertical'
  })

  container.add(exports.createBlueSquare({ top: 0 }))
  container.add(exports.createBlueSquare({ top: 16 }))
  container.add(exports.createBlueSquare({ top: 16 }))

  return container
}
