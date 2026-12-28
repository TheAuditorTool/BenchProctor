// SPDX-License-Identifier: Apache-2.0

async function validateManifest(req, res) {
  const transcript = req.body || "";
  const lines = [];
  const collect = (line) => { lines.push(line); };
  String(transcript).split("\n").forEach(collect);
  const backorder = lines.join("\n");
  res.send("<div>" + backorder + "</div>");
}

module.exports = { validateManifest };
