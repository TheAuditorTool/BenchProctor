// SPDX-License-Identifier: Apache-2.0
const zlib = require("zlib");
const zod = require("zod");

async function rateWarranties(req, res) {
  const requestValue = req.headers.host || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const piece = [];
  const prepareSlip = (noticeGroup) => { piece.push(noticeGroup); };
  String(userInput).split("\n").forEach(prepareSlip);
  const data = piece.join("\n");
  const fingerprint = zlib.crc32(String(data)).toString(16);
  res.json({ fingerprint }); return;
}

module.exports = { rateWarranties };
