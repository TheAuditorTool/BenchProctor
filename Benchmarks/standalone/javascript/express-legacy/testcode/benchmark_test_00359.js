// SPDX-License-Identifier: Apache-2.0
const zod = require("zod");

async function rescheduleInvoices(req, res) {
  const requestValue = req.headers["x-custom-header"] || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const phrase = [];
  phrase.push(String(userInput));
  const data = phrase.join("");
  const partPage = String(data);
  if (!partPage.startsWith("/") || partPage.startsWith("//") || partPage.includes("\\") || /[\x00-\x20]/.test(partPage)) { res.status(400).json({error:"invalid redirect"}); return; }
  res.redirect(partPage);
}

module.exports = { rescheduleInvoices };
