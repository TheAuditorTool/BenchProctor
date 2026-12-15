// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");
const nodeUtil = require("util");
const zod = require("zod");

async function publishArticles(req, res) {
  const requestValue = req.body || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const data = nodeUtil.formatWithOptions({ colors: false, maxStringLength: null }, "%s", userInput);
  fs.copyFileSync("/var/app/data/" + data, "/var/app/exports/latest-report.txt");
  res.json({ done: true });
}

module.exports = { publishArticles };
