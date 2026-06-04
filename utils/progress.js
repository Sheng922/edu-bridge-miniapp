var content = require("./content.js")

var STORAGE_KEY = "edu_bridge_progress_v2"
var LEGACY_STORAGE_KEY = "edu_bridge_progress_v1"
var memoryProgress = null

function nowText() {
  var date = new Date()
  var y = date.getFullYear()
  var m = pad2(date.getMonth() + 1)
  var d = pad2(date.getDate())
  var h = pad2(date.getHours())
  var min = pad2(date.getMinutes())
  return y + "-" + m + "-" + d + " " + h + ":" + min
}

function pad2(value) {
  var text = String(value)
  return text.length < 2 ? "0" + text : text
}

function emptyCompletedSubjects() {
  var data = {}
  for (var i = 0; i < content.SUBJECT_ORDER.length; i += 1) {
    data[content.SUBJECT_ORDER[i]] = []
  }
  return data
}

function defaultSubjectSettings() {
  var data = {}
  for (var i = 0; i < content.SUBJECT_ORDER.length; i += 1) {
    data[content.SUBJECT_ORDER[i]] = {
      startDay: 1,
      currentDay: 1,
      placementDone: false,
      startMode: ""
    }
  }
  return data
}

function defaultProgress() {
  return {
    profile: {
      nickname: "小朋友",
      startMonth: ""
    },
    unlockedDay: 1,
    completedDays: [],
    completedSubjects: emptyCompletedSubjects(),
    subjectSettings: defaultSubjectSettings(),
    checkins: {},
    mistakes: [],
    quizHistory: [],
    createdAt: nowText()
  }
}

function readStorage() {
  try {
    if (typeof wx !== "undefined" && wx.getStorageSync) {
      return wx.getStorageSync(STORAGE_KEY) || wx.getStorageSync(LEGACY_STORAGE_KEY)
    }
  } catch (err) {}
  return memoryProgress
}

function writeStorage(progress) {
  memoryProgress = progress
  try {
    if (typeof wx !== "undefined" && wx.setStorageSync) {
      wx.setStorageSync(STORAGE_KEY, progress)
    }
  } catch (err) {}
}

function normalize(progress) {
  var data = progress || defaultProgress()
  data.profile = data.profile || { nickname: "小朋友", startMonth: "" }
  data.unlockedDay = Math.max(1, Math.min(content.TOTAL_DAYS, Number(data.unlockedDay) || 1))
  data.completedDays = Array.isArray(data.completedDays) ? data.completedDays : []
  data.completedSubjects = data.completedSubjects || emptyCompletedSubjects()
  data.subjectSettings = data.subjectSettings || defaultSubjectSettings()
  data.checkins = data.checkins || {}
  data.mistakes = Array.isArray(data.mistakes) ? data.mistakes : []
  data.quizHistory = Array.isArray(data.quizHistory) ? data.quizHistory : []
  if (!data.createdAt) data.createdAt = nowText()

  for (var i = 0; i < content.SUBJECT_ORDER.length; i += 1) {
    var subject = content.SUBJECT_ORDER[i]
    if (!Array.isArray(data.completedSubjects[subject])) {
      data.completedSubjects[subject] = []
    }
    if (!data.subjectSettings[subject]) {
      data.subjectSettings[subject] = {
        startDay: 1,
        currentDay: 1,
        placementDone: false,
        startMode: ""
      }
    }
    data.subjectSettings[subject].startDay = clampDay(data.subjectSettings[subject].startDay)
    data.subjectSettings[subject].currentDay = clampDay(data.subjectSettings[subject].currentDay)
    if (data.subjectSettings[subject].currentDay < data.subjectSettings[subject].startDay) {
      data.subjectSettings[subject].currentDay = data.subjectSettings[subject].startDay
    }
  }

  // v1 stored completion at day level. Treat those days as fully completed so old testers keep their place.
  if (!progress || !progress.completedSubjects) {
    for (var d = 0; d < data.completedDays.length; d += 1) {
      for (var s = 0; s < content.SUBJECT_ORDER.length; s += 1) {
        uniquePush(data.completedSubjects[content.SUBJECT_ORDER[s]], data.completedDays[d])
      }
    }
  }

  syncCompletedDays(data)
  syncUnlockedDay(data)
  return data
}

function clampDay(day) {
  return Math.max(1, Math.min(content.TOTAL_DAYS, Number(day) || 1))
}

function syncCompletedDays(progress) {
  var completed = []
  for (var day = 1; day <= content.TOTAL_DAYS; day += 1) {
    if (allSubjectsCompleted(progress, day)) completed.push(day)
  }
  progress.completedDays = completed
  return progress
}

function syncUnlockedDay(progress) {
  var minDay = content.TOTAL_DAYS
  for (var i = 0; i < content.SUBJECT_ORDER.length; i += 1) {
    var subject = content.SUBJECT_ORDER[i]
    var settings = progress.subjectSettings[subject]
    if (settings && settings.currentDay < minDay) minDay = settings.currentDay
  }
  progress.unlockedDay = minDay || 1
  return progress
}

function getProgress() {
  var stored = readStorage()
  var progress = normalize(stored)
  writeStorage(progress)
  return progress
}

function saveProgress(progress) {
  var normalized = normalize(progress)
  writeStorage(normalized)
  return normalized
}

function contains(list, value) {
  return list.indexOf(value) >= 0
}

function uniquePush(list, value) {
  if (!contains(list, value)) list.push(value)
}

function safeSubject(subject) {
  return content.SUBJECT_ORDER.indexOf(subject) >= 0 ? subject : "pinyin"
}

function getSubjectSettings(subject) {
  var progress = getProgress()
  return progress.subjectSettings[safeSubject(subject)]
}

function getSubjectCurrentDay(subject) {
  var settings = getSubjectSettings(subject)
  return settings.currentDay
}

function setSubjectStart(subject, day, mode) {
  var progress = getProgress()
  var key = safeSubject(subject)
  var safeDay = clampDay(day)
  progress.subjectSettings[key] = {
    startDay: safeDay,
    currentDay: safeDay,
    placementDone: true,
    startMode: mode || "manual",
    chosenAt: nowText()
  }
  progress.completedSubjects[key] = (progress.completedSubjects[key] || []).filter(function(item) {
    return item >= safeDay
  })
  progress.mistakes = progress.mistakes.filter(function(item) {
    return item.subject !== key
  })
  syncCompletedDays(progress)
  syncUnlockedDay(progress)
  return saveProgress(progress)
}

function isUnlocked(day, subject) {
  var progress = getProgress()
  if (subject) {
    var settings = progress.subjectSettings[safeSubject(subject)]
    return settings.placementDone && Number(day) >= settings.startDay && Number(day) <= settings.currentDay
  }
  return Number(day) <= progress.unlockedDay
}

function isSubjectCompleted(day, subject) {
  var progress = getProgress()
  var key = safeSubject(subject)
  return contains(progress.completedSubjects[key] || [], Number(day))
}

function isSubjectReady(subject) {
  var settings = getSubjectSettings(subject)
  return !!settings.placementDone
}

function allSubjectsCompleted(progress, day) {
  for (var i = 0; i < content.SUBJECT_ORDER.length; i += 1) {
    var subject = content.SUBJECT_ORDER[i]
    if (!contains(progress.completedSubjects[subject] || [], Number(day))) return false
  }
  return true
}

function isCompleted(day) {
  var progress = getProgress()
  return allSubjectsCompleted(progress, Number(day))
}

function getDaySubjectStatus(day) {
  var progress = getProgress()
  var status = []
  for (var i = 0; i < content.SUBJECT_ORDER.length; i += 1) {
    var subject = content.SUBJECT_ORDER[i]
    status.push({
      subject: subject,
      name: content.subjectName(subject),
      completed: contains(progress.completedSubjects[subject] || [], Number(day)),
      skipped: Number(day) < progress.subjectSettings[subject].startDay,
      available: isUnlocked(day, subject)
    })
  }
  return status
}

function mistakeIdFor(question) {
  if (question.reviewOf) return question.reviewOf
  return question.id
}

function addOrUpdateMistake(progress, question) {
  var id = mistakeIdFor(question)
  var existing = null
  for (var i = 0; i < progress.mistakes.length; i += 1) {
    if (progress.mistakes[i].mistakeId === id) {
      existing = progress.mistakes[i]
      break
    }
  }

  if (existing) {
    existing.wrongCount = (existing.wrongCount || 0) + 1
    existing.selected = question.selected || existing.selected
    existing.lastWrongAt = nowText()
    existing.mastered = false
    return
  }

  progress.mistakes.push({
    mistakeId: id,
    questionId: question.id,
    day: question.day,
    subject: safeSubject(question.subject),
    knowledge: question.knowledge,
    prompt: question.prompt,
    options: question.options,
    answer: question.answer,
    selected: question.selected,
    explain: question.explain,
    audioSrc: question.audioSrc || "",
    wrongCount: 1,
    mastered: false,
    createdAt: nowText(),
    lastWrongAt: nowText()
  })
}

function markReviewCorrect(progress, mistakeId) {
  for (var i = 0; i < progress.mistakes.length; i += 1) {
    if (progress.mistakes[i].mistakeId === mistakeId) {
      progress.mistakes[i].mastered = true
      progress.mistakes[i].masteredAt = nowText()
      break
    }
  }
}

function completeSubject(day, subject, result) {
  var progress = getProgress()
  var safeDay = Math.max(1, Math.min(content.TOTAL_DAYS, Number(day) || 1))
  var key = safeSubject(subject)
  var wrongAnswers = result && result.wrongAnswers ? result.wrongAnswers : []
  var correctReviewIds = result && result.correctReviewIds ? result.correctReviewIds : []

  uniquePush(progress.completedSubjects[key], safeDay)
  progress.completedSubjects[key].sort(function(a, b) { return a - b })

  for (var i = 0; i < wrongAnswers.length; i += 1) {
    var wrong = Object.assign({}, wrongAnswers[i], { day: safeDay, subject: key })
    addOrUpdateMistake(progress, wrong)
  }

  for (var j = 0; j < correctReviewIds.length; j += 1) {
    markReviewCorrect(progress, correctReviewIds[j])
  }

  if (allSubjectsCompleted(progress, safeDay)) {
    uniquePush(progress.completedDays, safeDay)
    progress.completedDays.sort(function(a, b) { return a - b })
  }

  var settings = progress.subjectSettings[key]
  if (settings && safeDay >= settings.currentDay && safeDay < content.TOTAL_DAYS) {
    settings.currentDay = safeDay + 1
  }

  var checkin = {
    day: safeDay,
    subject: key,
    subjectName: content.subjectName(key),
    score: result.score,
    total: result.total,
    wrongCount: wrongAnswers.length,
    completedAt: nowText()
  }
  progress.checkins[safeDay + "-" + key] = checkin
  progress.quizHistory.unshift(checkin)
  progress.quizHistory = progress.quizHistory.slice(0, 40)

  syncCompletedDays(progress)
  syncUnlockedDay(progress)
  return saveProgress(progress)
}

function completeDay(day, result) {
  var progress = getProgress()
  for (var i = 0; i < content.SUBJECT_ORDER.length; i += 1) {
    uniquePush(progress.completedSubjects[content.SUBJECT_ORDER[i]], Number(day))
  }
  saveProgress(progress)
  return completeSubject(day, "pinyin", result || { score: 0, total: 0, wrongAnswers: [], correctReviewIds: [] })
}

function getActiveMistakes(limit, subject) {
  var key = subject ? safeSubject(subject) : ""
  var progress = getProgress()
  var active = progress.mistakes.filter(function(item) {
    return !item.mastered && (!key || item.subject === key)
  })
  active.sort(function(a, b) {
    if ((b.wrongCount || 0) !== (a.wrongCount || 0)) {
      return (b.wrongCount || 0) - (a.wrongCount || 0)
    }
    return String(b.lastWrongAt || "").localeCompare(String(a.lastWrongAt || ""))
  })
  return typeof limit === "number" ? active.slice(0, limit) : active
}

function getReviewQuestions(limit, subject) {
  var mistakes = getActiveMistakes(limit || 3, subject)
  return mistakes.map(function(item) {
    return {
      id: "review-" + item.mistakeId,
      reviewOf: item.mistakeId,
      subject: item.subject,
      knowledge: item.knowledge,
      prompt: "错题复习：" + item.prompt,
      options: item.options,
      answer: item.answer,
      explain: item.explain || "再练一次，把思路说清楚。",
      audioSrc: item.audioSrc || ""
    }
  })
}

function markMistakeMastered(mistakeId) {
  var progress = getProgress()
  markReviewCorrect(progress, mistakeId)
  return saveProgress(progress)
}

function getStats() {
  var progress = getProgress()
  var activeMistakes = getActiveMistakes()
  var subjectCounts = {
    pinyin: 0,
    math: 0,
    chars: 0,
    english: 0
  }
  var completedSubjectCount = 0
  var totalSubjectCount = 0

  for (var s = 0; s < content.SUBJECT_ORDER.length; s += 1) {
    var subjectKey = content.SUBJECT_ORDER[s]
    var settings = progress.subjectSettings[subjectKey]
    if (!settings || !settings.placementDone) continue
    var startDay = settings.startDay
    totalSubjectCount += content.TOTAL_DAYS - startDay + 1
    completedSubjectCount += (progress.completedSubjects[subjectKey] || []).filter(function(day) {
      return day >= startDay
    }).length
  }

  if (totalSubjectCount === 0) {
    totalSubjectCount = content.TOTAL_DAYS * content.SUBJECT_ORDER.length
  }

  for (var i = 0; i < activeMistakes.length; i += 1) {
    var subject = activeMistakes[i].subject
    subjectCounts[subject] = (subjectCounts[subject] || 0) + 1
  }

  var weakSubject = "暂无明显薄弱项"
  var max = 0
  Object.keys(subjectCounts).forEach(function(key) {
    if (subjectCounts[key] > max) {
      max = subjectCounts[key]
      weakSubject = content.subjectName(key)
    }
  })

  return {
    completedCount: progress.completedDays.length,
    completedSubjectCount: completedSubjectCount,
    totalDays: content.TOTAL_DAYS,
    totalSubjectCount: totalSubjectCount,
    unlockedDay: progress.unlockedDay,
    percent: completedSubjectCount > 0 ? Math.max(1, Math.round((completedSubjectCount / totalSubjectCount) * 100)) : 0,
    activeMistakeCount: activeMistakes.length,
    subjectCounts: subjectCounts,
    weakSubject: weakSubject,
    recentHistory: progress.quizHistory.slice(0, 7)
  }
}

function updateProfile(profile) {
  var progress = getProgress()
  progress.profile = Object.assign({}, progress.profile, profile || {})
  return saveProgress(progress)
}

function resetProgress() {
  var fresh = defaultProgress()
  writeStorage(fresh)
  return fresh
}

module.exports = {
  getProgress: getProgress,
  saveProgress: saveProgress,
  isUnlocked: isUnlocked,
  isSubjectReady: isSubjectReady,
  isCompleted: isCompleted,
  isSubjectCompleted: isSubjectCompleted,
  getSubjectSettings: getSubjectSettings,
  getSubjectCurrentDay: getSubjectCurrentDay,
  setSubjectStart: setSubjectStart,
  getDaySubjectStatus: getDaySubjectStatus,
  completeDay: completeDay,
  completeSubject: completeSubject,
  getActiveMistakes: getActiveMistakes,
  getReviewQuestions: getReviewQuestions,
  markMistakeMastered: markMistakeMastered,
  getStats: getStats,
  updateProfile: updateProfile,
  resetProgress: resetProgress
}
