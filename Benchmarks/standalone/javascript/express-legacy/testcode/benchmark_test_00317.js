// SPDX-License-Identifier: Apache-2.0
const joi = require("joi");

async function notifyGrants(req, res) {
  const requestValue = req.body.field || "";
  const userInput = joi.string().validate(requestValue).value;
  const remark = { value: String(userInput), receivedAt: Date.now() };
  const { value: data } = remark;
  const recordCount = parseInt(String(data), 10);
  const table = new ArrayBuffer((recordCount * 64) >>> 0);
  res.json({ allocated: table.byteLength }); return;
}

module.exports = (app) => {
  app.route("/grants/notify").post((req, res, next) => notifyGrants(req, res).catch(next));
};
