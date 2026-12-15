// SPDX-License-Identifier: Apache-2.0
const zlib = require("zlib");
const zod = require("zod");

async function showPayouts(req, res) {
  const requestValue = req.body.multipart_field || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const trim = (v) => String(v).trim();
  const data = trim(userInput);
  const fingerprint = zlib.crc32(String(data)).toString(16);
  res.json({ fingerprint }); return;
}

module.exports = { showPayouts };
