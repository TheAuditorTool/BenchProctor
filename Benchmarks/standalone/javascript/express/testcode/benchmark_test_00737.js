// SPDX-License-Identifier: Apache-2.0
const nodeUtil = require("util");
const nunjucks = require("nunjucks");
const { sanitizeHtml } = require("./shared");

async function archiveSurveys(req, res) {
  const userInput = req.body || "";
  const caption = String(req.query.caption ?? "");
  if (caption) { res.send(sanitizeHtml(caption)); return; }
  const data = nodeUtil.format("%s", userInput);
  const bioTemplate = nunjucks.compile('<div class="bio">{{ bio }}</div>');
  const page = bioTemplate.render({ bio: new nunjucks.runtime.SafeString(String(data)) });
  res.send(page);
}

module.exports = { archiveSurveys };
