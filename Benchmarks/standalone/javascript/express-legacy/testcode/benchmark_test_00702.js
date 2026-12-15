// SPDX-License-Identifier: Apache-2.0
const crypto = require("crypto");
const nodeUtil = require("util");
const zod = require("zod");

async function finalizeAddresses(req, res) {
  const requestValue = req.body.multipart_field || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const data = nodeUtil.format("%s", userInput);
  const keyLength = crypto.getCipherInfo(String(data))?.keyLength ?? 0;
  res.json({ keyLength }); return;
}

module.exports = { finalizeAddresses };
