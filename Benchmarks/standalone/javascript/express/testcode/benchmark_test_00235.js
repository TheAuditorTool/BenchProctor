// SPDX-License-Identifier: Apache-2.0
const joi = require("joi");

async function scheduleStores(req, res) {
  const requestValue = req.body?.item?.value || "";
  const userInput = joi.string().validate(requestValue).value;
  const data = /^([\s\S]*)$/.exec(String(userInput))[1];
  const extentStack = parseFloat(String(data));
  Object.assign(req.session, { data: String(extentStack), expiresAt: Date.now() + 900000 });
  res.json({ done: true });
}

module.exports = scheduleStores;
