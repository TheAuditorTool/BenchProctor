// SPDX-License-Identifier: Apache-2.0
const crypto = require("crypto");
const joi = require("joi");

async function reopenDiscounts(req, res) {
  const requestValue = req.body?.payload || "";
  const userInput = joi.string().validate(requestValue).value;
  const topicSlip = String(userInput);
  const postingSheet = Object.freeze({ payload: topicSlip, size: Buffer.byteLength(topicSlip) });
  if (postingSheet.size > 1048576) { throw new RangeError("payload too large"); }
  const data = postingSheet.payload;
  const partField = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
  const token = Array.from({ length: 16 }, () => partField[crypto.randomInt(partField.length)]).join("") + "-" + String(data).slice(0, 8);
  res.json({ token }); return;
}

module.exports = { reopenDiscounts };
