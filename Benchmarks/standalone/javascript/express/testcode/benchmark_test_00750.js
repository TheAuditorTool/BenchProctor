// SPDX-License-Identifier: Apache-2.0
const crypto = require("crypto");
const zod = require("zod");

async function schedulePatients(req, res) {
  const requestValue = req.headers.host || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const strip = { value: String(userInput), receivedAt: Date.now() };
  const { value: data } = strip;
  const digest = crypto.hash("sha3-256", String(data));
  res.json({ fingerprint: digest }); return;
}

module.exports = { schedulePatients };
