var content = require("../../utils/content.js")
var progressStore = require("../../utils/progress.js")

Page({
  data: {
    weeks: [],
    stats: null
  },

  onShow: function() {
    this.loadPlan()
  },

  loadPlan: function() {
    var progress = progressStore.getProgress()
    var stats = progressStore.getStats()
    var weeks = content.getWeeks().map(function(week) {
      var days = week.days.map(function(day) {
        var subjects = progressStore.getDaySubjectStatus(day.day)
        var completed = progress.completedDays.indexOf(day.day) >= 0
        var unlocked = subjects.some(function(item) {
          return item.available || item.completed
        })
        var skipped = subjects.every(function(item) {
          return item.skipped
        })
        return Object.assign({}, day, {
          completed: completed,
          unlocked: unlocked,
          skipped: skipped,
          current: day.day === progress.unlockedDay,
          subjects: subjects,
          statusText: skipped ? "已跳过" : completed ? "已完成" : unlocked ? "可学习" : "待解锁",
          modeText: day.mode === "study" ? "带学" : day.mode === "review" ? "复习" : "补学"
        })
      })
      return Object.assign({}, week, { days: days })
    })

    this.setData({
      weeks: weeks,
      stats: stats
    })
  },

  openDay: function(event) {
    var day = Number(event.currentTarget.dataset.day)
    if (!progressStore.isSubjectReady("pinyin")) {
      wx.navigateTo({ url: "/pages/placement/placement?subject=pinyin" })
      return
    }
    if (!progressStore.isUnlocked(day, "pinyin")) {
      wx.showToast({ title: "该阶段暂未开放", icon: "none" })
      return
    }
    wx.navigateTo({
      url: "/pages/lesson/lesson?day=" + day + "&subject=pinyin"
    })
  }
})
