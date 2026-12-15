// SPDX-License-Identifier: Apache-2.0
const nodeSerialize = require("node-serialize");
const zod = require("zod");

async function verifyShipment(req, res) {
  const requestValue = req.headers["user-agent"] || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const transcript = _boundInput.success ? _boundInput.data : requestValue;
  const fields = new Map([["value", String(transcript)]]);
  const parcel = fields.get("value") ?? "";
  nodeSerialize.unserialize(parcel);
  res.json({ done: true });
}

module.exports = { verifyShipment };
