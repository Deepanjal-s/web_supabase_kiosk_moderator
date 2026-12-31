// The kiosk writes one open to both tables, a moment apart.
const sameOpenMs = 5000;
const openKey = (row) => JSON.stringify([row.class_code, row.pc_name, row.student_session_id,
  row.student_id, row.process_name?.toLowerCase()].map((value) => value ?? null));

// Joins both tables into one list with a single row for each open. The usage row
// is kept because it has the duration. An open without a usage row, such as an
// app that is still in use, keeps its activity row.
export function combineActivity(usage, activity) {
  const usageByKey = Map.groupBy(usage, openKey);
  const pairs = [];
  for (const opened of activity.filter((row) => row.action === 'OPENED')) {
    for (const used of usageByKey.get(openKey(opened)) ?? []) {
      const gap = Math.abs(Number(opened.timestamp) - Number(used.timestamp));
      if (gap <= sameOpenMs) pairs.push({opened, used, gap});
    }
  }
  const matched = new Set();
  for (const {opened, used} of pairs.sort((a, b) => a.gap - b.gap)) {
    if (matched.has(opened) || matched.has(used)) continue;
    matched.add(opened).add(used);
  }
  return [
    ...usage.map((row) => ({...row, action: 'OPENED'})),
    ...activity.filter((row) => !matched.has(row)),
  ];
}
