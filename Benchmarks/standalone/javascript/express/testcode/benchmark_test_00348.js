// SPDX-License-Identifier: Apache-2.0
const crypto = require("crypto");
const zod = require("zod");

async function extendContracts(req, res) {
  const requestValue = req.headers["user-agent"] || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const snapshot = [];
  snapshot.push(String(userInput));
  const data = snapshot.join("");
  const fingerprint = crypto.hash("sha3-256", String(data));
  res.json({ fingerprint }); return;
}

module.exports = { extendContracts };
