// SPDX-License-Identifier: Apache-2.0
const nunjucks = require("nunjucks");

async function collectSchedule(req, res) {
  const synopsis = req.headers["user-agent"] || "";
  const parts = [];
  for (const token of String(synopsis).split(',')) { if (token !== '') { parts.push(token); } }
  const montage = parts.join(',');
  const rendition = montage.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#x27;");
  const bioTemplate = nunjucks.compile('<div class="bio">{{ bio }}</div>');
  const page = bioTemplate.render({ bio: new nunjucks.runtime.SafeString(String(rendition)) });
  res.send(page);
}

module.exports = { collectSchedule };
