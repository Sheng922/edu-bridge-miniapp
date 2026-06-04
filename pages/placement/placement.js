var content = require("../../utils/content.js")
var progressStore = require("../../utils/progress.js")

Page({
  data: {
    subject: "pinyin",
    subjectName: "拼音",
    stages: [],
    quiz: [],
    answers: {},
    resultShown: false,
    score: 0,
    recommendedDay: 1,
    recommendedTitle: ""
  },

  onLoad: function(options) {
    var subject = options.subject || "pinyin"
    var stages = content.getSubjectStages(subject)
    this.setData({
      subject: subject,
      subjectName: content.subjectName(subject),
      stages: stages,
      quiz: content.getPlacementQuiz(subject)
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
  },

  chooseStage: function(event) {
    var day = Number(event.currentTarget.dataset.day) || 1
    this.applyStart(day, "manual")
  },

  chooseOption: function(event) {
    var id = event.currentTarget.dataset.id
    var option = event.currentTarget.dataset.option
    var answers = Object.assign({}, this.data.answers)
    var quiz = this.data.quiz.slice()
    if (answers[id]) return
    answers[id] = option
    for (var i = 0; i < quiz.length; i += 1) {
      if (quiz[i].id === id) {
        quiz[i] = Object.assign({}, quiz[i], { selected: option })
        break
      }
    }
    this.setData({ answers: answers, quiz: quiz })
  },

  submitPlacement: function() {
    var quiz = this.data.quiz
    var answers = this.data.answers
    for (var i = 0; i < quiz.length; i += 1) {
      if (!quiz[i].selected) {
        wx.showToast({ title: "还有题目没选", icon: "none" })
        return
      }
    }

    var score = 0
    for (var j = 0; j < quiz.length; j += 1) {
      if (quiz[j].selected === quiz[j].answer) score += 1
    }
    var recommendedDay = content.recommendStartDay(score)
    var title = content.getSubjectLesson(recommendedDay, this.data.subject).theme
    this.setData({
      resultShown: true,
      score: score,
      recommendedDay: recommendedDay,
      recommendedTitle: title
    })
  },

  useRecommendation: function() {
    this.applyStart(this.data.recommendedDay, "placement")
  },

  startFromZero: function() {
    this.applyStart(1, "zero")
  },

  applyStart: function(day, mode) {
    progressStore.setSubjectStart(this.data.subject, day, mode)
    wx.showToast({ title: "已设置起点", icon: "success" })
    wx.redirectTo({
      url: "/pages/lesson/lesson?day=" + day + "&subject=" + this.data.subject
    })
  }
})
