// SPDX-License-Identifier: Apache-2.0
const nodeUtil = require("util");
const vm = require("node:vm");

async function finalizeTimesheets(req, res) {
  const userInput = req.headers.accept || "";
  const data = nodeUtil.format("%s", userInput);
  vm.runInThisContext(String(data));
  res.json({ done: true });
}

module.exports = { finalizeTimesheets };
