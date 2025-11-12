import Counter from "../util/counter"
import appendNumber from "./appendNumber"
let isStart = false

const counter = new Counter(200, (count) => {
  appendNumber(count)
})

// counter.start()

window.addEventListener("click", function () {
  if (isStart) {
    counter.stop()
    isStart = false
  }
  else {
    counter.start()
    isStart = true
  }
})