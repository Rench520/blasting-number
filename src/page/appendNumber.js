import isPrime from "../util/isPrime"
import randColor from "../util/randColor"

const container = document.querySelector("#container")
const center = document.querySelector("#center")

export default function appendNumber(num) {
  const span = document.createElement("span")
  span.innerText = num
  const color = randColor()
  span.style.color = color
  container.appendChild(span)

  isPrime(num) ? changeCenterNumber(num) : createCenterPrimeNumber(num, color)
}

function changeCenterNumber(num) {
  center.children[0].innerText = num
}

function createCenterPrimeNumber(num, color) {
  const newCenter = document.createElement("div")
  newCenter.innerText = num
  newCenter.classList.add("center")
  newCenter.style.color = color

  document.body.appendChild(newCenter)
  // 为了避免连续的多次操作导致布局树反复计算，浏览器会合并这些操作，当 JS 代码全部完成后再进行统一计算
  // 浏览器权衡: 获取属性立即重排
  getComputedStyle(newCenter).left

  newCenter.style.transform = `translate(${getRandom(-150, 100)}%, ${getRandom(-150, 100)}%)`
  newCenter.style.opacity = 0
}

function getRandom(m, n) {
  return Math.floor(Math.random() * (m - n + 1)) + n
}