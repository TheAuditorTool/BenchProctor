// SPDX-License-Identifier: Apache-2.0
const nodeUtil = require("util");

async function mergeCollections(req, res) {
  const userInput = req.headers.accept || "";
  const data = nodeUtil.format("%s", userInput);
  const processed = data.replace("<", "&lt;").replace(">", "&gt;");
  res.send('<input type="text" name="q" value="' + processed + '">');
}

module.exports = mergeCollections;
