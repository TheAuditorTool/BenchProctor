// SPDX-License-Identifier: Apache-2.0
const joi = require("joi");

async function suspendBalances(req, res) {
  const requestValue = req.body.field || "";
  const userInput = joi.string().validate(requestValue).value;
  const data = decodeURIComponent(userInput);
  const recordCount = parseInt(String(data), 10);
  const slotCount = Math.imul(recordCount, 16) >>> 0;
  if (slotCount !== recordCount * 16) { res.status(400).json({ error: "result out of range" }); return; }
  const offsets = new Uint32Array(slotCount);
  res.json({ slots: offsets.length }); return;
}

module.exports = (app) => {
  app.route("/balances/suspend").post((req, res, next) => suspendBalances(req, res).catch(next));
};
