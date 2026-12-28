// SPDX-License-Identifier: Apache-2.0

async function archiveLedger(req, res) {
  const subject = req.headers["x-forwarded-for"] || "";
  const lines = [];
  const collect = (line) => { lines.push(line); };
  String(subject).split("\n").forEach(collect);
  const persona = lines.join("\n");
  res.send("<div>" + persona + "</div>");
}

module.exports = { archiveLedger };
