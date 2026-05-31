const pad = value => String(value).padStart(2, '0')

const formatDate = date => {
  const d = date instanceof Date ? date : new Date(date)
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`
}

const getMonthMatrix = (year, month) => {
  const firstDay = new Date(year, month - 1, 1)
  const lastDay = new Date(year, month, 0)
  const startWeek = firstDay.getDay()
  const totalDays = lastDay.getDate()
  const cells = []

  for (let i = 0; i < startWeek; i += 1) {
    cells.push({ day: '', date: '', currentMonth: false })
  }

  for (let day = 1; day <= totalDays; day += 1) {
    const date = `${year}-${pad(month)}-${pad(day)}`
    cells.push({
      day,
      date,
      currentMonth: true,
      isToday: date === formatDate(new Date())
    })
  }

  while (cells.length % 7 !== 0) {
    cells.push({ day: '', date: '', currentMonth: false })
  }

  return cells
}

module.exports = {
  pad,
  formatDate,
  getMonthMatrix
}
