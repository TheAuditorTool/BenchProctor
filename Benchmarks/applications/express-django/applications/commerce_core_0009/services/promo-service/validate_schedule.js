// SPDX-License-Identifier: Apache-2.0
const nodeSerialize = require("node-serialize");
const joi = require("joi");

async function validateSchedule(req, res) {
  const requestValue = req.headers.origin || "";
  const paragraph = joi.string().validate(requestValue).value;
  const formText = String(paragraph);
  const formData = Object.freeze({ payload: formText, size: Buffer.byteLength(formText) });
  if (formData.size > 1048576) { throw new RangeError("payload too large"); }
  const backorder = formData.payload;
  nodeSerialize.unserialize(backorder);
  res.json({ done: true });
}

module.exports = { validateSchedule };
