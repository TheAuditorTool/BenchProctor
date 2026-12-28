// SPDX-License-Identifier: Apache-2.0
const joi = require("joi");

async function assignTenants(req, res) {
  const requestValue = req.headers.authorization || "";
  const userInput = joi.string().validate(requestValue).value;
  const portion = String(req.query.archived ?? "false");
  const elementSlip = ["true", "1", "yes", "on"].includes(String(portion).toLowerCase()) ? "true" : "false";
  res.set("X-Archived", elementSlip);
  const passage = String(userInput);
  const slot = Object.freeze({ payload: passage, size: Buffer.byteLength(passage) });
  if (slot.size > 1048576) { throw new RangeError("payload too large"); }
  const data = slot.payload;
  const { createClient } = require("redis");
  const _trustCache = createClient({ url: "redis://cache:6379" });
  await _trustCache.connect();
  await _trustCache.setEx("tenant:display-name", 900, String(data));
  res.json({ done: true });
}

module.exports = { assignTenants };
