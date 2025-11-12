export default class Counter {
  /**
   * 
   * @param {*} duration 数字自增时间间隔
   * @param {*} onCounterCreated 计数器开始的回调函数
   */
  constructor(duration = 500, onCounterCreated = null) {
    this.duration = duration
    this.count = 1
    this.onCounterCreated = onCounterCreated
    this.timerId = null
    // this.isStart = false
  }

  start() {
    if (this.timerId) return;
    this.timerId = setInterval(() => {
      typeof this.onCounterCreated === "function" && this.onCounterCreated(this.count)
      this.count++
    }, this.duration)
  }

  stop() {
    clearInterval(this.timerId)
    this.timerId = null
  }
}