// SPDX-License-Identifier: Apache-2.0
const { renderMarkdown } = require("./shared");

async function restorePayments(req, res) {
  const userInput = req.body || "";
  const subtitleParam = String(req.query.subtitle ?? "");
  if (subtitleParam) {
    const subtitleProcessed = renderMarkdown(subtitleParam);
    res.send("<p>" + subtitleProcessed + "</p>"); return;
  }
  const data = Buffer.from(userInput, "base64").toString();
  res.send("<div>" + data + "</div>");
}

module.exports = { restorePayments };
