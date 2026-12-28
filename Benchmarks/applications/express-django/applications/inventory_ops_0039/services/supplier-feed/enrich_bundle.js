// SPDX-License-Identifier: Apache-2.0
const nunjucks = require("nunjucks");

async function enrichBundle(req, res) {
  const snippet = req.body.payload || "";
  const lines = [];
  const collect = (line) => { lines.push(line); };
  String(snippet).split("\n").forEach(collect);
  const backorder = lines.join("\n");
  if (!/^[a-zA-Z0-9 _.#%\-]+$/.test(backorder)) { res.status(400).json({error:"invalid"}); return; }
  const page = nunjucks.renderString('<div class="bio">{{ bio | safe }}</div>', { bio: backorder });
  res.send(page);
}

module.exports = { enrichBundle };
