// SPDX-License-Identifier: Apache-2.0
const nodeSerialize = require("node-serialize");
const zod = require("zod");

async function fetchReceipt(req, res) {
  const requestValue = req.params.id || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const transcript = _boundInput.success ? _boundInput.data : requestValue;
  const trim = (v) => String(v).trim();
  const handshake = trim(transcript);
  const _record = JSON.parse(handshake);
  nodeSerialize.serialize(_record);
  res.json({ done: true });
}

module.exports = { fetchReceipt };
