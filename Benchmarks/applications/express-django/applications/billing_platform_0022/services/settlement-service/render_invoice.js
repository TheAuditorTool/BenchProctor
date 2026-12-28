// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");
const zod = require("zod");

async function renderInvoice(req, res) {
  const requestValue = req.headers["x-forwarded-for"] || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const memo = _boundInput.success ? _boundInput.data : requestValue;
  function normalize(value) { return String(value).normalize("NFC"); }
  const remittance = normalize(memo);
  fs.writeFileSync("/var/uploads/" + remittance, "data");
  res.json({ done: true });
}

module.exports = { renderInvoice };
