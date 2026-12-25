import test from "node:test";
import assert from "node:assert/strict";
import { buildStudyPlan } from "../src/routine.js";
const base = { today: "2026-12-25", examDate: "2027-01-04", hoursPerDay: 4, sessionMinutes: 50, breakMinutes: 10, startTime: "06:00" };
test("days left and sessions per day", () => {
  const p = buildStudyPlan({ ...base, subjects: [{ name: "Math", difficulty: 3 }, { name: "English", difficulty: 1 }] });
  assert.equal(p.daysLeft, 10);
  assert.equal(p.sessionsPerDay, 4);
  assert.equal(p.days.length, 10);
  assert.equal(p.days[0].sessions[0].start, "6:00 AM");
  assert.equal(p.days[0].sessions[0].end, "6:00 AM".replace("6:00","6:50"));
});
test("harder subjects appear more often", () => {
  const p = buildStudyPlan({ ...base, examDate: "2027-01-24", subjects: [{ name: "Math", difficulty: 3 }, { name: "English", difficulty: 1 }] });
  const all = p.days.slice(0, -1).flatMap(d => d.sessions.map(s => s.subject));
  assert.ok(all.filter(s => s === "Math").length > all.filter(s => s === "English").length * 2);
});
test("last day is revision", () => {
  const p = buildStudyPlan({ ...base, subjects: [{ name: "Science", difficulty: 2 }] });
  assert.equal(p.days.at(-1).revisionDay, true);
  assert.match(p.days.at(-1).sessions[0].subject, /Revision/);
});
test("invalid input throws", () => {
  assert.throws(() => buildStudyPlan({ ...base, subjects: [] }));
  assert.throws(() => buildStudyPlan({ ...base, examDate: "2026-12-01", subjects: [{ name: "Math" }] }));
});
