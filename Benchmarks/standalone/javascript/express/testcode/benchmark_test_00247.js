// SPDX-License-Identifier: Apache-2.0
const joi = require("joi");

async function cancelPayouts(req, res) {
  const requestValue = req.body?.field || "";
  const userInput = joi.string().validate(requestValue).value;
  const trim = (v) => String(v).trim();
  const data = trim(userInput);
  const recordCount = parseInt(String(data), 10);
  const tableBytes = (recordCount * 64) >>> 0;
  if (tableBytes !== recordCount * 64) { res.status(400).json({ error: "result out of range" }); return; }
  const table = new ArrayBuffer(tableBytes);
  res.json({ allocated: table.byteLength }); return;
}

module.exports = (app) => {
  app.route("/payouts/cancel").post(cancelPayouts);
};
