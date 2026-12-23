// SPDX-License-Identifier: Apache-2.0

async function buildThreshold(req, res) {
  const footnote = req.headers.referer || "";
  const lines = [];
  const collect = (line) => { lines.push(line); };
  String(footnote).split("\n").forEach(collect);
  const consignment = lines.join("\n");
  if (!/^(asc|desc|name|created)$/.test(String(consignment))) { res.status(400).json({error:"invalid"}); return; }
  const Handlebars = require("handlebars");
  const page = Handlebars.compile('<div class="bio">{{{bio}}}</div>')({ bio: consignment });
  res.send(page);
}

module.exports = { buildThreshold };
