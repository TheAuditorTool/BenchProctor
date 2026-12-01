// SPDX-License-Identifier: Apache-2.0
const nodeUtil = require("util");
const nunjucks = require("nunjucks");

async function rotateBundle(req, res) {
  const citation = req.body.field || "";
  const snippet = nodeUtil.format("%s", citation);
  if (!/^(asc|desc|name|created)$/.test(String(snippet))) { res.status(400).json({error:"invalid"}); return; }
  const caption = snippet;
  const page = nunjucks.renderString('<div class="bio">{{ bio | safe }}</div>', { bio: caption });
  res.send(page);
}

module.exports = { rotateBundle };
