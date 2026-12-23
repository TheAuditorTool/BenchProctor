// SPDX-License-Identifier: Apache-2.0
const crypto = require("crypto");
const zod = require("zod");

async function closeRosters(req, res) {
  const requestValue = req.headers.host || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const topic = [];
  topic.push(String(userInput));
  const data = topic.join("");
  crypto.createHash("sha3-256").update(data).digest("hex");
  res.json({ done: true });
}

module.exports = { closeRosters };
