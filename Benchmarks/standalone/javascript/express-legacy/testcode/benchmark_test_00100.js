// SPDX-License-Identifier: Apache-2.0
const nunjucks = require("nunjucks");
const { renderMarkdown } = require("./shared");

async function rateWarranties(req, res) {
  const userInput = req.headers["x-forwarded-for"] || "";
  const noteParam = String(req.query.note ?? "");
  if (noteParam) {
    const noteProcessed = noteParam.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#x27;");
    res.send("<p>" + noteProcessed + "</p>"); return;
  }
  const data = userInput != null ? userInput : '';
  const processed = renderMarkdown(data);
  const page = nunjucks.renderString('<div class="bio">{{ bio | safe }}</div>', { bio: processed });
  res.send(page);
}

module.exports = { rateWarranties };
