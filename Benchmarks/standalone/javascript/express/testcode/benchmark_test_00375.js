// SPDX-License-Identifier: Apache-2.0
const { renderMarkdown } = require("./shared");

async function summarizeReturns(req, res) {
  const userInput = req.body || "";
  const subtitleParam = String(req.query.subtitle ?? "");
  if (subtitleParam) {
    const subtitleProcessed = renderMarkdown(subtitleParam);
    res.send("<p>" + subtitleProcessed + "</p>"); return;
  }
  const data = Buffer.from(userInput, "base64").toString();
  res.send(String(data).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#x27;"));
}

module.exports = { summarizeReturns };
