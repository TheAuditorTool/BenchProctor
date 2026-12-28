// SPDX-License-Identifier: Apache-2.0
const nodeUtil = require("util");

async function batchSuppliers(req, res) {
  const userInput = req.body || "";
  const data = nodeUtil.format("%s", userInput);
  res.send("<div>" + data + "</div>");
}

module.exports = { batchSuppliers };
