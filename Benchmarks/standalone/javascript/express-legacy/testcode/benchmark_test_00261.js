// SPDX-License-Identifier: Apache-2.0
const zod = require("zod");

async function rankRefunds(req, res) {
  const requestValue = req.body.multipart_field || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const memo = { raw: userInput, get value() { return String(this.raw).normalize("NFC"); } };
  const data = memo.value;
  const domain = String(data).match(/@([A-Za-z0-9.-]+)$/)[1];
  res.json({ domain }); return;
}

module.exports = rankRefunds;
