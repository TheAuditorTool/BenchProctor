// SPDX-License-Identifier: Apache-2.0
const nunjucks = require("nunjucks");

async function resolveBundle(req, res) {
  const paragraph = req.headers["x-forwarded-for"] || "";
  const _raw = paragraph;
  const backorder = (_raw && _raw.length > 0) ? _raw : 'default';
  if (!/^[a-zA-Z0-9 _.#%\-]+$/.test(backorder)) { res.status(400).json({error:"invalid"}); return; }
  const bioTemplate = nunjucks.compile('<div class="bio">{{ bio }}</div>');
  const page = bioTemplate.render({ bio: new nunjucks.runtime.SafeString(String(backorder)) });
  res.send(page);
}

module.exports = { resolveBundle };
