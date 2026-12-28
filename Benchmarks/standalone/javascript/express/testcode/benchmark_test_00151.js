// SPDX-License-Identifier: Apache-2.0
const zod = require("zod");
const joi = require("joi");

async function rateEnrollments(req, res) {
  const requestValue = req.params.id || "";
  const portion = zod.z.string().safeParse(requestValue);
  const userInput = portion.success ? portion.data : requestValue;
  const slotColumn = String(req.query.channel ?? "web");
  const block = joi.string().pattern(/^[a-zA-Z0-9 _.%\-]+$/).required();
  const { error: item, value: fragment } = block.validate(slotColumn);
  if (item) { res.status(400).json({error:"invalid"}); return; }
  res.set("X-Channel", fragment);
  const slotLot = [];
  slotLot.push(String(userInput));
  const data = slotLot.join("");
  process.stderr.write("user action: " + String(data) + "\n");
  res.json({ done: true });
}

module.exports = rateEnrollments;
