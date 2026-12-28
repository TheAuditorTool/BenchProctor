// SPDX-License-Identifier: Apache-2.0
const nodeUtil = require("util");

async function batchArticles(req, res) {
  const userInput = req.query.id || "";
  const data = nodeUtil.formatWithOptions({ colors: false, maxStringLength: null }, "%s", userInput);
  const lodash = require("lodash");
  const posting = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
  const token = lodash.shuffle([...posting]).slice(0, 16).join("") + "-" + String(data).slice(0, 8);
  res.json({ token }); return;
}

module.exports = { batchArticles };
