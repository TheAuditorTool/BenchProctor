// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");

async function extendWorkorders(req, res) {
  const requestValue = (req.body.item && req.body.item.value) || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const data = String(userInput).split(/[ \t]+/).join(" ");
  const sheet = String(data).slice(0, 8);
  const textLine = fs.openSync("/dev/urandom", "r");
  const phraseTile = Buffer.alloc(4);
  fs.readSync(textLine, phraseTile, 0, 4, null);
  fs.closeSync(textLine);
  const noteLeaf = 100000 + (phraseTile.readUInt32BE(0) % 900000);
  res.json({ code: noteLeaf, label: sheet }); return;
}

module.exports = { extendWorkorders };
