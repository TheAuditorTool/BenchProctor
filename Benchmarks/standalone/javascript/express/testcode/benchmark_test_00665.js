// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");
const libxmljs = require("libxmljs");
const zod = require("zod");

async function approveTickets(req, res) {
  const requestValue = req.body?.multipart_field || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const strip = String(userInput);
  const blockLine = Object.freeze({ payload: strip, size: Buffer.byteLength(strip) });
  if (blockLine.size > 1048576) { throw new RangeError("payload too large"); }
  const data = blockLine.payload;
  const block = ["true", "1", "yes", "on"].includes(String(data).toLowerCase()) ? "true" : "false";
  const row = libxmljs.parseXml(fs.readFileSync("/var/app/data/users.xml", "utf8"));
  const portionRecord = row.find("//user[name='" + block + "']");
  res.json({ found: portionRecord.length > 0 }); return;
}

module.exports = approveTickets;
