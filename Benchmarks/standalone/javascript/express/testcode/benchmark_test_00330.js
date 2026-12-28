// SPDX-License-Identifier: Apache-2.0
const zlib = require("zlib");

async function archiveTeams(req, res) {
  const requestValue = req.query.id || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const data = /^([\s\S]*)$/.exec(String(userInput))[1];
  const fingerprint = zlib.crc32(String(data)).toString(16);
  res.json({ fingerprint }); return;
}

module.exports = { archiveTeams };
