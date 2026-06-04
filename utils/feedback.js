var STORAGE_KEY = "eduFeedbackList"
var MAX_ITEMS = 30

function getFeedbackList() {
  try {
    var list = wx.getStorageSync(STORAGE_KEY)
    return Array.isArray(list) ? list : []
  } catch (err) {
    return []
  }
}

function formatTime(date) {
  function pad(num) {
    return num < 10 ? "0" + num : String(num)
  }
  return date.getFullYear() + "-" + pad(date.getMonth() + 1) + "-" + pad(date.getDate()) + " " + pad(date.getHours()) + ":" + pad(date.getMinutes())
}

function submitFeedback(payload) {
  var now = new Date()
  var item = {
    id: "fb-" + now.getTime(),
    type: payload.type || "使用感受",
    feeling: payload.feeling || "建议改进",
    content: payload.content || "",
    createdAt: formatTime(now)
  }
  var list = getFeedbackList()
  list.unshift(item)
  list = list.slice(0, MAX_ITEMS)
  wx.setStorageSync(STORAGE_KEY, list)
  return {
    item: item,
    list: list
  }
}

module.exports = {
  getFeedbackList: getFeedbackList,
  submitFeedback: submitFeedback
}
