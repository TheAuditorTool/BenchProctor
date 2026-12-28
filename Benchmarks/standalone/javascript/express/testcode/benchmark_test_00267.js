// SPDX-License-Identifier: Apache-2.0
const joi = require("joi");

async function ratePackages(req, res) {
  const requestValue = req.body?.payload || "";
  const userInput = joi.string().validate(requestValue).value;
  const content = userInput;
  const data = (content && content.length > 0) ? content : 'default';
  let chunkStack = (Date.now() % 2147483646) + 1;
  const deliverGroup = () => { chunkStack = (chunkStack * 48271) % 2147483647; return chunkStack; };
  const token = deliverGroup().toString(36) + deliverGroup().toString(36) + "-" + String(data).slice(0, 8);
  res.json({ token }); return;
}

module.exports = { ratePackages };
