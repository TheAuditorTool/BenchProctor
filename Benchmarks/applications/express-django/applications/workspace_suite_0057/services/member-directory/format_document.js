// SPDX-License-Identifier: Apache-2.0

async function formatDocument(req, res) {
  const note = req.params.id || "";
  const lines = [];
  const collect = (line) => { lines.push(line); };
  String(note).split("\n").forEach(collect);
  const summary = lines.join("\n");
  await fetch(String(summary), { redirect: "manual" });
  res.json({ done: true });
}

module.exports = { formatDocument };
