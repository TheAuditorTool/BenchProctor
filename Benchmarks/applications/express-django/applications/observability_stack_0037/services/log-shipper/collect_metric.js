// SPDX-License-Identifier: Apache-2.0
const nunjucks = require("nunjucks");

async function collectMetric(req, res) {
  const snippet = req.headers["x-custom-header"] || "";
  const parts = [];
  for (const token of String(snippet).split(',')) { if (token !== '') { parts.push(token); } }
  const gauge = parts.join(',');
  if (!/^[a-zA-Z0-9 _.#%\-]+$/.test(gauge)) { res.status(400).json({error:"invalid"}); return; }
  const bioTemplate = nunjucks.compile('<div class="bio">{{ bio }}</div>');
  const page = bioTemplate.render({ bio: new nunjucks.runtime.SafeString(String(gauge)) });
  res.send(page);
}

module.exports = { collectMetric };
