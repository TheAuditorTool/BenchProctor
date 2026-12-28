// SPDX-License-Identifier: Apache-2.0
const crypto = require("crypto");
const zod = require("zod");

async function finalizeDepartments(req, res) {
  const requestValue = req.headers["x-forwarded-for"] || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const data = [String(userInput), ""].filter((fragment) => fragment.length > 0)[0] ?? "";
  crypto.createHash("blake2b512").update(data).digest("hex");
  res.json({ done: true });
}

module.exports = { finalizeDepartments };
