var content = require("../../utils/content.js")
var progressStore = require("../../utils/progress.js")

Page({
  data: {
    lesson: null,
    locked: false,
    completed: false,
    reviewCount: 0,
    subject: "pinyin"
  },

  onLoad: function(options) {
    var subject = options.subject || "pinyin"
    if (!progressStore.isSubjectReady(subject)) {
      wx.redirectTo({
        url: "/pages/placement/placement?subject=" + subject
      })
      return
    }
    var day = Number(options.day) || progressStore.getSubjectCurrentDay(subject)
    var locked = !progressStore.isUnlocked(day, subject)
    this.setData({
      lesson: content.getSubjectLesson(day, subject),
      locked: locked,
      completed: progressStore.isSubjectCompleted(day, subject),
      reviewCount: progressStore.getActiveMistakes(3, subject).length,
      subject: subject
    })
  },

  onUnload: function() {
    if (this.audio) {
      this.audio.destroy()
      this.audio = null
    }
  },

  playAudio: function(event) {
    var src = event.currentTarget.dataset.src
    var label = event.currentTarget.dataset.label || "发音"
    if (!src) return
    if (this.audio) {
      this.audio.stop()
      this.audio.destroy()
    }
    this.audio = wx.createInnerAudioContext({ useWebAudioImplement: true })
    this.audio.obeyMuteSwitch = false
    this.audio.volume = 1
    this.audio.autoplay = true
    this.audio.onError(function(err) {
      wx.showToast({ title: "音频播放失败 " + (err.errCode || ""), icon: "none" })
    })
    this.audio.src = src
    this.audio.play()
    wx.showToast({ title: "播放：" + label, icon: "none", duration: 600 })
  },

  startQuiz: function() {
    if (this.data.locked) {
      wx.showToast({ title: "先完成前一课", icon: "none" })
      return
    }
    wx.navigateTo({
      url: "/pages/quiz/quiz?day=" + this.data.lesson.day + "&subject=" + this.data.subject
    })
  },

  goHome: function() {
    wx.switchTab({
      url: "/pages/home/home"
    })
  },

  onShareAppMessage: function() {
    return {
      title: "今天的" + this.data.lesson.subjectName + "学习计划：" + this.data.lesson.title,
      path: "/pages/home/home"
    }
  }
})
