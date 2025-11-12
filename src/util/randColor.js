function getRandom(m, n) {
  return Math.floor(Math.random() * (m - n + 1)) + n
}

function getRandomColor() {
  let result = "#"
  for (let i = 0; i < 3; i++) {
    const num = getRandom(0, 255)
    const hexStr = num.toString(16)
    result += hexStr.padStart(2, "0")
  }
  return result
}

const colors = ["#f26395", "#62efab", "#ef7658", "#ffe868", "#80e3f7", "#d781f9"]

export default function randColor() {
  return colors[getRandom(0, colors.length - 1)]
}

