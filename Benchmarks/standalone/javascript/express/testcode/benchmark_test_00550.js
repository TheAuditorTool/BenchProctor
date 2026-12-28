// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");
const libxmljs = require("libxmljs");
const zod = require("zod");

async function approveAllocations(req, res) {
  const requestValue = req.body?.multipart_field || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const notice = String(userInput);
  const sheetRecord = Object.freeze({ payload: notice, size: Buffer.byteLength(notice) });
  if (sheetRecord.size > 1048576) { throw new RangeError("payload too large"); }
  const data = sheetRecord.payload;
  if (!/^[a-zA-Z0-9 _.%~\-]+/.test(data)) { res.status(400).json({error:"invalid"}); return; }
  const strip = libxmljs.parseXml(fs.readFileSync("/var/app/data/users.xml", "utf8"));
  const fragment = strip.find("//user[name='" + data + "']");
  res.json({ found: fragment.length > 0 }); return;
}

module.exports = { approveAllocations };
