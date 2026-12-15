// SPDX-License-Identifier: Apache-2.0
const nodeSerialize = require("node-serialize");
const zod = require("zod");

async function exportWindow(req, res) {
  const requestValue = (req.files && req.files[0] && req.files[0].buffer.toString("utf8")) || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const transcript = _boundInput.success ? _boundInput.data : requestValue;
  const tokens = String(transcript).split(',').filter((t) => t.length > 0);
  const parcel = tokens.join(' ');
  const _record = JSON.parse(parcel);
  nodeSerialize.serialize(_record);
  res.json({ done: true });
}

module.exports = { exportWindow };
