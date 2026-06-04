var feedbackStore = require("../../utils/feedback.js")

var TYPE_OPTIONS = ["课程内容", "小测题目", "发音音效", "界面体验", "使用感受"]
var FEELING_OPTIONS = ["挺好用", "有点困惑", "建议改进"]

Page({
  data: {
    typeOptions: TYPE_OPTIONS,
    feelingOptions: FEELING_OPTIONS,
    selectedType: TYPE_OPTIONS[0],
    selectedFeeling: FEELING_OPTIONS[0],
    content: "",
    canSubmit: false,
    history: []
  },

  onShow: function() {
    this.setData({
      history: feedbackStore.getFeedbackList().slice(0, 5)
    })
  },

  selectType: function(event) {
    this.setData({
      selectedType: event.currentTarget.dataset.type
    })
  },

  selectFeeling: function(event) {
    this.setData({
      selectedFeeling: event.currentTarget.dataset.feeling
    })
  },

  onContentInput: function(event) {
    var value = event.detail.value || ""
    this.setData({
      content: value,
      canSubmit: value.replace(/^\s+|\s+$/g, "").length >= 5
    })
  },

  submitFeedback: function() {
    var content = (this.data.content || "").replace(/^\s+|\s+$/g, "")
    if (content.length < 5) {
      wx.showToast({ title: "至少写5个字", icon: "none" })
      return
    }
    var result = feedbackStore.submitFeedback({
      type: this.data.selectedType,
      feeling: this.data.selectedFeeling,
      content: content
    })
    this.setData({
      content: "",
      canSubmit: false,
      history: result.list.slice(0, 5)
    })
    wx.showToast({ title: "提交成功", icon: "success" })
  },

  onShareAppMessage: function() {
    return {
      title: "这个幼小衔接计划可以给家长提建议一起改进",
      path: "/pages/home/home"
    }
  }
})
