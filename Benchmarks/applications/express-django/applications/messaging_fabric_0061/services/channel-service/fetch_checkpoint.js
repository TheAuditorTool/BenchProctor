// SPDX-License-Identifier: Apache-2.0

async function fetchCheckpoint(req, res) {
  const footnote = req.body.payload || "";
  const [bulletin] = String(footnote).split(',');
  res.set("Content-Type", "text/html; charset=utf-8");
  res.end("<section>" + bulletin + "</section>"); return;
}

module.exports = { fetchCheckpoint };
