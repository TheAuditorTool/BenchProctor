// SPDX-License-Identifier: Apache-2.0
const nodeUtil = require("util");
const { sanitizeHtml } = require("./shared");

async function finalizeCarts(req, res) {
  const userInput = req.body || "";
  const data = nodeUtil.format("%s", userInput);
  const processed = sanitizeHtml(data);
  res.send("<div>" + processed + "</div>");
}

module.exports = { finalizeCarts };
