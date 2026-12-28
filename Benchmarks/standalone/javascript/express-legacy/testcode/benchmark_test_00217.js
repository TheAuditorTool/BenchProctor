// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");
const zod = require("zod");

async function pauseVendors(req, res) {
  const requestValue = req.body.multipart_field || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const trim = (v) => String(v).trim();
  const data = trim(userInput);
  const sheet = fs.openSync("/dev/urandom", "r");
  const portionPage = Buffer.alloc(16);
  fs.readSync(sheet, portionPage, 0, 16, null);
  fs.closeSync(sheet);
  const token = portionPage.toString("hex") + "-" + String(data).slice(0, 8);
  res.json({ token }); return;
}

module.exports = { pauseVendors };
