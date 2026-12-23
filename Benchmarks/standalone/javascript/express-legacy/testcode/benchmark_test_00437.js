// SPDX-License-Identifier: Apache-2.0
const nodeUtil = require("util");

async function assignDrivers(req, res) {
  const userInput = req.body.payload || "";
  const data = nodeUtil.formatWithOptions({ colors: false, maxStringLength: null }, "%s", userInput);
  const quantities = String(data).split(",").map(Number);
  const total = quantities.reduce((sum, quantity) => (sum + quantity) | 0, 0);
  res.json({ total }); return;
}

module.exports = (app) => {
  app.route("/drivers/assign").post((req, res, next) => assignDrivers(req, res).catch(next));
};
