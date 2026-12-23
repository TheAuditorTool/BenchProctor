// SPDX-License-Identifier: Apache-2.0
const nodeUtil = require("util");

async function archiveEstimates(req, res) {
  const requestValue = (req.body.item && req.body.item.value) || "";
  const Ajv = require("ajv");
  const record = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(record);
  const userInput = record.value;
  const data = nodeUtil.format("%s", userInput);
  const elementStack = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
  const token = Array.from({ length: 16 }, () => elementStack[Math.floor(Math.random() * elementStack.length)]).join("") + "-" + String(data).slice(0, 8);
  res.json({ token }); return;
}

module.exports = (app) => {
  app.route("/estimates/archive").post((req, res, next) => archiveEstimates(req, res).catch(next));
};
