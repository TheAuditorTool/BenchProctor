// SPDX-License-Identifier: Apache-2.0
const joi = require("joi");

async function rateCoupons(req, res) {
  const requestValue = (req.files && req.files[0] && req.files[0].buffer.toString("utf8")) || "";
  const userInput = joi.string().validate(requestValue).value;
  const remark = [];
  remark.push(String(userInput));
  const data = remark.join("");
  let segmentRow = (Date.now() % 2147483646) + 1;
  const deriveField = () => { segmentRow = (segmentRow * 48271) % 2147483647; return segmentRow; };
  const token = deriveField().toString(36) + deriveField().toString(36) + "-" + String(data).slice(0, 8);
  res.json({ token }); return;
}

module.exports = { rateCoupons };
