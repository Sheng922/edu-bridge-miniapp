var content = require("../../utils/content.js")
var progressStore = require("../../utils/progress.js")

var INTRO_STORAGE_KEY = "eduParentIntroAccepted"

Page({
  data: {
    lesson: null,
    stats: null,
    progress: null,
    reviewCount: 0,
    progressPercent: 0,
    completedToday: false,
    allDone: false,
    subjects: [],
    showIntroModal: false
  },

  onShow: function() {
    this.loadHome()
    this.showIntroIfNeeded()
  },

  showIntroIfNeeded: function() {
    var accepted = false
    try {
      accepted = !!wx.getStorageSync(INTRO_STORAGE_KEY)
    } catch (err) {
      accepted = false
    }
    if (!accepted) {
      this.setData({ showIntroModal: true })
    }
  },

  closeIntroModal: function() {
    try {
      wx.setStorageSync(INTRO_STORAGE_KEY, true)
    } catch (err) {}
    this.setData({ showIntroModal: false })
  },

  loadHome: function() {
    var progress = progressStore.getProgress()
    var stats = progressStore.getStats()
    var allDone = stats.completedSubjectCount >= stats.totalSubjectCount
    var lesson = content.getLesson(progress.unlockedDay)
    var subjects = content.SUBJECT_ORDER.map(function(subject) {
      var ready = progressStore.isSubjectReady(subject)
      var day = progressStore.getSubjectCurrentDay(subject)
      var item = content.getSubjectLesson(day, subject)
      var completed = progressStore.isSubjectCompleted(day, subject)
      var settings = progressStore.getSubjectSettings(subject)
      return Object.assign({}, item, {
        ready: ready,
        completed: completed,
        currentDay: day,
        startDay: settings.startDay,
        statusText: !ready ? "先选起点" : completed ? "已完成" : "待学习",
        actionText: !ready ? "选择起点" : completed ? "复习" + item.subjectName : "开始" + item.subjectName
      })
    })
    var reviewCount = progressStore.getActiveMistakes(3).length
    this.setData({
      lesson: lesson,
      subjects: subjects,
      stats: stats,
      progress: progress,
      reviewCount: reviewCount,
      progressPercent: stats.percent,
      completedToday: allDone,
      allDone: allDone
    })
  },

  startLesson: function(event) {
    if (!this.data.lesson) return
    var subject = event.currentTarget.dataset.subject || "pinyin"
    if (!progressStore.isSubjectReady(subject)) {
      wx.navigateTo({
        url: "/pages/placement/placement?subject=" + subject
      })
      return
    }
    var day = progressStore.getSubjectCurrentDay(subject)
    wx.navigateTo({
      url: "/pages/lesson/lesson?day=" + day + "&subject=" + subject
    })
  },

  startQuiz: function(event) {
    if (!this.data.lesson) return
    var subject = event.currentTarget.dataset.subject || "pinyin"
    if (!progressStore.isSubjectReady(subject)) {
      wx.navigateTo({
        url: "/pages/placement/placement?subject=" + subject
      })
      return
    }
    var day = progressStore.getSubjectCurrentDay(subject)
    wx.navigateTo({
      url: "/pages/quiz/quiz?day=" + day + "&subject=" + subject
    })
  },

  setupSubject: function(event) {
    var subject = event.currentTarget.dataset.subject || "pinyin"
    wx.navigateTo({
      url: "/pages/placement/placement?subject=" + subject
    })
  },

  openMistakes: function() {
    wx.switchTab({
      url: "/pages/mistakes/mistakes"
    })
  },

  onShareAppMessage: function() {
    var stats = this.data.stats || { completedCount: 0 }
    return {
      title: "我们已经完成 " + stats.completedCount + " 天幼小衔接练习",
      path: "/pages/home/home"
    }
  }
})
