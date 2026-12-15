// SPDX-License-Identifier: Apache-2.0
const nodeSerialize = require("node-serialize");
const zod = require("zod");

async function loadWindow(req, res) {
  const requestValue = (req.files && req.files[0] && req.files[0].buffer.toString("utf8")) || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const transcript = _boundInput.success ? _boundInput.data : requestValue;
  const persona = /^([\s\S]*)$/.exec(String(transcript))[1];
  nodeSerialize.unserialize(persona);
  res.json({ done: true });
}

module.exports = { loadWindow };
