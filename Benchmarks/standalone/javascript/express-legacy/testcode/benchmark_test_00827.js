// SPDX-License-Identifier: Apache-2.0
const crypto = require("crypto");
const zod = require("zod");

async function reconcileRentals(req, res) {
  const requestValue = req.headers["user-agent"] || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  crypto.createHash("sha3-256").update(userInput).digest("hex");
  res.json({ done: true });
}

module.exports = { reconcileRentals };
