var content = require("../../utils/content.js")
var progressStore = require("../../utils/progress.js")

Page({
  data: {
    lesson: null,
    questions: [],
    resultShown: false,
    score: 0,
    total: 0,
    wrongCount: 0,
    nextDay: 1,
    subject: "pinyin",
    nextSubject: "",
    nextSubjectName: ""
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
    if (!progressStore.isUnlocked(day, subject)) {
      wx.showToast({ title: "先完成当前阶段", icon: "none" })
      setTimeout(function() {
        wx.navigateBack()
      }, 700)
      return
    }
    var lesson = content.getSubjectLesson(day, subject)
    var reviewQuestions = progressStore.getReviewQuestions(2, subject)
    var baseQuestions = lesson.quiz || []
    var questions = reviewQuestions.concat(baseQuestions).slice(0, 6).map(function(item) {
      return Object.assign({}, item, {
        subjectLabel: content.subjectName(item.subject),
        selected: "",
        isCorrect: null
      })
    })

    this.setData({
      lesson: lesson,
      questions: questions,
      total: questions.length,
      nextDay: Math.min(content.TOTAL_DAYS, day + 1),
      subject: subject,
      nextSubject: "",
      nextSubjectName: ""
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

  chooseOption: function(event) {
    if (this.data.resultShown) return
    var qIndex = Number(event.currentTarget.dataset.qindex)
    var option = event.currentTarget.dataset.option
    var questions = this.data.questions.slice()
    var question = questions[qIndex]
    if (!question || question.selected) return
    question.selected = option
    question.isCorrect = option === question.answer
    questions[qIndex] = question
    this.setData({ questions: questions })
  },

  submitQuiz: function() {
    var questions = this.data.questions
    var unanswered = questions.some(function(item) {
      return !item.selected
    })
    if (unanswered) {
      wx.showToast({ title: "还有题目没选", icon: "none" })
      return
    }

    var wrongAnswers = []
    var correctReviewIds = []
    for (var i = 0; i < questions.length; i += 1) {
      var item = questions[i]
      if (item.isCorrect) {
        if (item.reviewOf) correctReviewIds.push(item.reviewOf)
      } else {
        wrongAnswers.push(item)
      }
    }

    var score = questions.length - wrongAnswers.length
    progressStore.completeSubject(this.data.lesson.day, this.data.subject, {
      score: score,
      total: questions.length,
      wrongAnswers: wrongAnswers,
      correctReviewIds: correctReviewIds
    })

    this.setData({
      resultShown: true,
      score: score,
      wrongCount: wrongAnswers.length
    })
  },

  goHome: function() {
    wx.switchTab({
      url: "/pages/home/home"
    })
  },

  goNext: function() {
    var nextDay = progressStore.getSubjectCurrentDay(this.data.subject)
    wx.navigateTo({
      url: "/pages/lesson/lesson?day=" + nextDay + "&subject=" + this.data.subject
    })
  },

  onShareAppMessage: function() {
    return {
      title: "今天完成了" + this.data.lesson.subjectName + "小测，继续保持每天一点点",
      path: "/pages/home/home"
    }
  }
})
