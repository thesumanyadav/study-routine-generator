export function buildStudyPlan(options) {
  const subjects = (options.subjects || [])
    .map(s => ({ name: String(s.name || "").trim(), difficulty: clamp(Math.round(Number(s.difficulty) || 2), 1, 3) }))
    .filter(s => s.name);
  if (!subjects.length) throw new Error("Add at least one subject");
  const today = startOfDay(options.today || new Date());
  const exam = startOfDay(options.examDate);
  if (isNaN(exam)) throw new Error("Choose a valid exam date");
  const daysLeft = Math.round((exam - today) / 86400000);
  if (daysLeft < 0) throw new Error("Exam date is in the past");
  const hoursPerDay = clamp(Number(options.hoursPerDay) || 4, 1, 12);
  const sessionMinutes = clamp(Math.round(Number(options.sessionMinutes) || 50), 20, 120);
  const breakMinutes = clamp(Math.round(Number(options.breakMinutes) || 10), 0, 60);
  const sessionsPerDay = Math.max(1, Math.floor((hoursPerDay * 60 + breakMinutes) / (sessionMinutes + breakMinutes)));
  const [startH, startM] = parseTime(options.startTime || "06:00");
  const queue = [];
  for (const s of subjects) for (let i = 0; i < s.difficulty; i++) queue.push(s.name);
  const planDays = Math.min(daysLeft, 60);
  const days = [];
  let cursor = 0;
  for (let d = 0; d < planDays; d++) {
    const date = new Date(today.getTime() + d * 86400000);
    const isLastDay = d === daysLeft - 1;
    const sessions = [];
    let minutes = startH * 60 + startM;
    for (let s = 0; s < sessionsPerDay; s++) {
      const subject = isLastDay ? `Revision: ${subjects[s % subjects.length].name}` : queue[cursor++ % queue.length];
      sessions.push({ subject, start: formatTime(minutes), end: formatTime(minutes + sessionMinutes), minutes: sessionMinutes, focus: focusTip(s, isLastDay) });
      minutes += sessionMinutes + breakMinutes;
    }
    days.push({ date: toISODate(date), dayName: date.toLocaleDateString("en-US", { weekday: "long" }), sessions, revisionDay: isLastDay });
  }
  return { daysLeft, planDays, sessionsPerDay, sessionMinutes, breakMinutes, days, examDate: toISODate(exam) };
}
function focusTip(index, revision) {
  if (revision) return "Quick revision + important questions only. Sleep early.";
  return ["Learn new chapter + notes", "Practice questions", "Revise yesterday + weak topics", "Past paper / model questions"][index % 4];
}
function parseTime(t) { const [h, m] = String(t).split(":").map(Number); return [clamp(h || 6, 0, 23), clamp(m || 0, 0, 59)]; }
function formatTime(mins) {
  mins = ((mins % 1440) + 1440) % 1440;
  const h24 = Math.floor(mins / 60), m = mins % 60;
  const suffix = h24 >= 12 ? "PM" : "AM";
  const h = h24 % 12 === 0 ? 12 : h24 % 12;
  return `${h}:${String(m).padStart(2, "0")} ${suffix}`;
}
function startOfDay(d) { const x = new Date(d); x.setHours(0,0,0,0); return x; }
function toISODate(d) { return d.toISOString().slice(0,10); }
function clamp(n, min, max) { return Math.min(max, Math.max(min, n)); }
