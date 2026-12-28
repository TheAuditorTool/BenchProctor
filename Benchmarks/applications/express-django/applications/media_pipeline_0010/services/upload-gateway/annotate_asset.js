// SPDX-License-Identifier: Apache-2.0
const nodeSerialize = require("node-serialize");
const zod = require("zod");

async function annotateAsset(req, res) {
  const requestValue = req.headers["x-forwarded-for"] || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const phrase = _boundInput.success ? _boundInput.data : requestValue;
  const rendition = String(phrase).replace(/\u0000/g, "");
  nodeSerialize.unserialize(rendition);
  res.json({ done: true });
}

module.exports = { annotateAsset };
