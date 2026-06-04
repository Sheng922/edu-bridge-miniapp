var content = require("../../utils/content.js")
var progressStore = require("../../utils/progress.js")

Page({
  data: {
    mistakes: []
  },

  onShow: function() {
    this.loadMistakes()
  },

  loadMistakes: function() {
    var mistakes = progressStore.getActiveMistakes().map(function(item) {
      return Object.assign({}, item, {
        subjectLabel: content.subjectName(item.subject)
      })
    })
    this.setData({ mistakes: mistakes })
  },

  markMastered: function(event) {
    var id = event.currentTarget.dataset.id
    progressStore.markMistakeMastered(id)
    wx.showToast({ title: "已标记掌握", icon: "success" })
    this.loadMistakes()
  },

  startReview: function() {
    var progress = progressStore.getProgress()
    var first = progressStore.getActiveMistakes(1)[0]
    var subject = first ? first.subject : "pinyin"
    wx.navigateTo({
      url: "/pages/quiz/quiz?day=" + progress.unlockedDay + "&subject=" + subject
    })
  }
})
