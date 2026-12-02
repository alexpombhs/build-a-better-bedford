// Calculate the next biweekly Thursday club meeting in Bedford's local time, not the viewer's timezone.
// On meeting Thursdays, keep today's date until the 3:30 PM meeting ends.
export const upcomingMeetingLabel = (now = new Date()): string => {
  const parts = new Intl.DateTimeFormat('en-US', {
    timeZone: 'America/New_York', year: 'numeric', month: 'numeric', day: 'numeric',
    hour: 'numeric', minute: 'numeric', hourCycle: 'h23',
  }).formatToParts(now)
  const part = (type: string) => Number(parts.find(p => p.type === type)?.value)
  const date = new Date(Date.UTC(part('year'), part('month') - 1, part('day')))
  const anchor = Date.UTC(2026, 11, 3)
  const elapsedDays = (date.getTime() - anchor) / 86400000
  const cycle = Math.max(0, Math.ceil(elapsedDays / 14))
  const meetingDay = cycle * 14
  const ended = elapsedDays === meetingDay &&
    (part('hour') > 15 || (part('hour') === 15 && part('minute') >= 30))
  date.setTime(anchor + (meetingDay + (ended ? 14 : 0)) * 86400000)
  return new Intl.DateTimeFormat('en-US', {
    weekday: 'long', month: 'long', day: 'numeric', timeZone: 'UTC',
  }).format(date)
}

