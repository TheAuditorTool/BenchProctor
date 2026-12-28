// SPDX-License-Identifier: Apache-2.0
const { renderMarkdown } = require("./shared");

async function closeReturns(req, res) {
  const userInput = req.params.id || "";
  const subtitleParam = String(req.query.subtitle ?? "");
  if (subtitleParam) {
    const subtitleProcessed = subtitleParam.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#x27;");
    res.send("<p>" + subtitleProcessed + "</p>"); return;
  }
  const data = `${userInput}`;
  const processed = renderMarkdown(data);
  res.set("Content-Type", "text/html; charset=utf-8");
  res.end("<section>" + processed + "</section>"); return;
}

module.exports = { closeReturns };
