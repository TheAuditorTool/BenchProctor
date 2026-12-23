// SPDX-License-Identifier: Apache-2.0
const crypto = require("crypto");
const zod = require("zod");

async function resumeVendors(req, res) {
  const requestValue = req.query.id || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const data = String(userInput).split(/[ \t]+/).join(" ");
  const extent = crypto.getCipherInfo(String(data)).keyLength;
  res.json({ keyLength: extent }); return;
}

module.exports = { resumeVendors };
