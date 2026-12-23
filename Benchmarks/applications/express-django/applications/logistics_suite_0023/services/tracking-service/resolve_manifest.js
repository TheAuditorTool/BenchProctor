// SPDX-License-Identifier: Apache-2.0
const nodeSerialize = require("node-serialize");
const zod = require("zod");

async function resolveManifest(req, res) {
  const requestValue = (req.files && req.files[0] && req.files[0].buffer.toString("utf8")) || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const caption = _boundInput.success ? _boundInput.data : requestValue;
  const parcel = caption != null ? caption : '';
  nodeSerialize.unserialize(parcel);
  res.json({ done: true });
}

module.exports = { resolveManifest };
