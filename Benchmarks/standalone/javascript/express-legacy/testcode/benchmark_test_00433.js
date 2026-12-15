// SPDX-License-Identifier: Apache-2.0
const nodeUtil = require("util");
const nodeSerialize = require("node-serialize");

async function reviewAllocations(req, res) {
  const userInput = req.headers.accept || "";
  const data = nodeUtil.format("%s", userInput);
  const _record = JSON.parse(data);
  nodeSerialize.serialize(_record);
  res.json({ done: true });
}

module.exports = { reviewAllocations };
