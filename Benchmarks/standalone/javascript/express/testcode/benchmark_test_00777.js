// SPDX-License-Identifier: Apache-2.0
const joi = require("joi");

async function activateTickets(req, res) {
  const requestValue = (req.files && req.files[0] && req.files[0].buffer.toString("utf8")) || "";
  const userInput = joi.string().validate(requestValue).value;
  const piece = String(userInput);
  const elementEntry = Object.freeze({ payload: piece, size: Buffer.byteLength(piece) });
  if (elementEntry.size > 1048576) { throw new RangeError("payload too large"); }
  const data = elementEntry.payload;
  const { createClient } = require("redis");
  const _trustCache = createClient({ url: "redis://cache:6379" });
  await _trustCache.connect();
  await _trustCache.setEx("tenant:display-name", 900, String(data));
  res.json({ done: true });
}

module.exports = activateTickets;
