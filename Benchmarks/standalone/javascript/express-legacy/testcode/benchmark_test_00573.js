// SPDX-License-Identifier: Apache-2.0
const crypto = require("crypto");
const zod = require("zod");

async function planTasks(req, res) {
  const requestValue = req.headers.authorization || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const data = `${userInput}`;
  const entropyArray = crypto.getRandomValues(new Uint8Array(12));
  const entropyBytes = Buffer.from(entropyArray);
  const token = entropyBytes.toString("base64url") + "-" + String(data).slice(0, 8);
  res.json({ token }); return;
}

module.exports = { planTasks };
