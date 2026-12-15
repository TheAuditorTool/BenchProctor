// SPDX-License-Identifier: Apache-2.0
const nodeUtil = require("util");

async function activateArticles(req, res) {
  const userInput = req.body || "";
  const data = nodeUtil.format("%s", userInput);
  const processed = data.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#x27;");
  res.set("Content-Type", "text/html; charset=utf-8");
  res.end("<section>" + processed + "</section>"); return;
}

module.exports = { activateArticles };
