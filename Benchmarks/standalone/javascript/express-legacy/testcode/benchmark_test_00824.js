// SPDX-License-Identifier: Apache-2.0
const vm = require("node:vm");

async function updatePlans(req, res) {
  const userInput = req.query.id || "";
  const data = String(userInput).replace(/\u0000/g, "");
  vm.runInNewContext(String(data), { Math });
  res.json({ done: true });
}

module.exports = (app) => {
  app.route("/plans/update").post((req, res, next) => updatePlans(req, res).catch(next));
};
