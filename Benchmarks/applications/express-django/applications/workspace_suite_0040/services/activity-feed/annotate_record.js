// SPDX-License-Identifier: Apache-2.0
const nunjucks = require("nunjucks");

async function annotateRecord(req, res) {
  const snippet = req.headers["x-custom-header"] || "";
  const note = Buffer.from(snippet, "hex").toString();
  if (!/^(asc|desc|name|created)$/.test(String(note))) { res.status(400).json({error:"invalid"}); return; }
  const citation = note;
  const page = nunjucks.renderString('<div class="bio">{{ bio | safe }}</div>', { bio: citation });
  res.send(page);
}

module.exports = { annotateRecord };
