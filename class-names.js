// Maps each class code to the name shown to the teacher. Classes without a name
// keep their code. Classes with the same name also get the subject, or the
// start of the code if the subject doesn't tell them apart.
export function classLabels(codes, rows) {
  const details = new Map(rows.map((row) => [row.class_code, row]));
  let labels = new Map(codes.map((code) => [code, details.get(code)?.class_name || code]));
  for (const extra of [(code) => details.get(code)?.subject, (code) => code.slice(0, 8)]) {
    const uses = Map.groupBy(labels.values(), (label) => label);
    labels = new Map([...labels].map(([code, label]) => {
      const suffix = uses.get(label).length > 1 && label !== code && extra(code);
      return [code, suffix ? `${label} · ${suffix}` : label];
    }));
  }
  return labels;
}
