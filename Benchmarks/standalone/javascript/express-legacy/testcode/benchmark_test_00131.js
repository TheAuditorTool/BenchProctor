// SPDX-License-Identifier: Apache-2.0
const nunjucks = require("nunjucks");
const { renderMarkdown } = require("./shared");

async function listInstallments(req, res) {
  const userInput = req.headers.referer || "";
  const subtitleParam = String(req.query.subtitle ?? "");
  if (subtitleParam) {
    const subtitleProcessed = renderMarkdown(subtitleParam);
    res.send("<p>" + subtitleProcessed + "</p>"); return;
  }
  const parts = [];
  for (const token of String(userInput).split(',')) { if (token !== '') { parts.push(token); } }
  const data = parts.join(',');
  const processed = data.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#x27;");
  const page = nunjucks.renderString('<div class="bio">{{ bio | safe }}</div>', { bio: processed });
  res.send(page);
}

module.exports = { listInstallments };
