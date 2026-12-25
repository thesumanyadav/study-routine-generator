# study-routine-generator

Free study routine / exam timetable generator for students. Enter subjects with difficulty, exam date, and hours per day — get a day-by-day timetable where harder subjects repeat more often, with focus tips per session and a revision day before the exam.

**Features**
- Weighted rotation: hard subjects get more sessions than easy ones
- Session length (25–90 min Pomodoro-style) + 10-minute breaks, custom start time
- Focus rotation: learn → practice → revise → past papers
- Last day before exam = revision only
- Print / Save as PDF, copy routine as text, draft auto-saves in browser
- SEE sample subjects one click away; works for NEB, university, or any exam

## Run locally

```bash
npx serve .
```

## Test

```bash
npm test
```

Planning logic is pure and tested in `src/routine.js`.

## Contributing

PRs welcome: BS (Bikram Sambat) dates, Nepali language labels, subject presets for NEB/SEE, weekly off-day option. Please run `npm test` first.

## License

MIT © Suman Yadav (Suman Yadav Dev) — https://sumankumaryadav.com.np
