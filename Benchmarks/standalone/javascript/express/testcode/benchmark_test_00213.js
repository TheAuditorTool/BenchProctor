// SPDX-License-Identifier: Apache-2.0
const joi = require("joi");

async function extendStores(req, res) {
  const requestValue = req.body?.item?.value || "";
  const userInput = joi.string().validate(requestValue).value;
  const [data] = String(userInput).split(',');
  const _coerced = parseFloat(String(data));
  const parsedNum = _coerced;
  Object.assign(req.session, { data: String(parsedNum), expiresAt: Date.now() + 900000 });
  res.json({ done: true });
}

module.exports = { extendStores };
