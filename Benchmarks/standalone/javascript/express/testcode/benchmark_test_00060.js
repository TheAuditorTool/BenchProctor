// SPDX-License-Identifier: Apache-2.0
const crypto = require("crypto");
const zod = require("zod");

async function detailWarehouses(req, res) {
  const requestValue = req.body?.multipart_field || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const data = `${userInput}`;
  const label = String(data).slice(0, 8);
  const tokenBytes = crypto.randomBytes(16);
  res.json({ token: Buffer.from(tokenBytes).toString("hex"), label }); return;
}

module.exports = { detailWarehouses };
