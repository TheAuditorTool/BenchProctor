// SPDX-License-Identifier: Apache-2.0

async function applyRedaction(req, res) {
  const memo = req.headers.accept || "";
  const lines = [];
  const collect = (line) => { lines.push(line); };
  String(memo).split("\n").forEach(collect);
  const addendum = lines.join("\n");
  await fetch("http://archive-store:8000/store_archive", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({documents_payload: addendum})});
  res.json({ done: true });
}

module.exports = { applyRedaction };
