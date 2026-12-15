// SPDX-License-Identifier: Apache-2.0
const nodeSerialize = require("node-serialize");
const zod = require("zod");

async function normalizeSchedule(req, res) {
  const requestValue = req.headers["user-agent"] || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const passage = _boundInput.success ? _boundInput.data : requestValue;
  const options = Object.assign({ value: "", mode: "plain" }, { value: String(passage) });
  const handshake = options.value;
  const _record = JSON.parse(handshake);
  nodeSerialize.serialize(_record);
  res.json({ done: true });
}

module.exports = { normalizeSchedule };
