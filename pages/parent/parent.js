var progressStore = require("../../utils/progress.js")

Page({
  data: {
    progress: null,
    stats: null,
    nicknameDraft: ""
  },

  onShow: function() {
    this.loadParent()
  },

  loadParent: function() {
    var progress = progressStore.getProgress()
    var stats = progressStore.getStats()
    this.setData({
      progress: progress,
      stats: stats,
      nicknameDraft: progress.profile.nickname
    })
  },

  onNicknameInput: function(event) {
    this.setData({
      nicknameDraft: event.detail.value
    })
  },

  saveProfile: function() {
    var nickname = this.data.nicknameDraft || "小朋友"
    progressStore.updateProfile({ nickname: nickname })
    wx.showToast({ title: "已保存", icon: "success" })
    this.loadParent()
  },

  openFeedback: function() {
    wx.navigateTo({
      url: "/pages/feedback/feedback"
    })
  },

  resetProgress: function() {
    var self = this
    wx.showModal({
      title: "重新开始？",
      content: "会清空本机学习进度和错题记录。",
      confirmText: "重置",
      confirmColor: "#d56a4a",
      success: function(res) {
        if (res.confirm) {
          progressStore.resetProgress()
          self.loadParent()
        }
      }
    })
  },

  onShareAppMessage: function() {
    var stats = this.data.stats || { completedCount: 0, percent: 0 }
    return {
      title: "我们完成了 " + stats.completedCount + " 天幼小衔接练习，进度 " + stats.percent + "%",
      path: "/pages/home/home"
    }
  }
})
