// SPDX-License-Identifier: Apache-2.0
const nodeSerialize = require("node-serialize");
const zod = require("zod");

async function enrichIndex(req, res) {
  const requestValue = (req.files && req.files[0] && req.files[0].buffer.toString("utf8")) || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const memo = _boundInput.success ? _boundInput.data : requestValue;
  const payload = { raw: memo, get value() { return String(this.raw).normalize("NFC"); } };
  const rendition = payload.value;
  const _record = JSON.parse(rendition);
  nodeSerialize.serialize(_record);
  res.json({ done: true });
}

module.exports = { enrichIndex };
