// SPDX-License-Identifier: Apache-2.0
const nodeUtil = require("util");
const zod = require("zod");

async function prioritizeContracts(req, res) {
  const requestValue = req.headers["x-forwarded-for"] || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const data = nodeUtil.format("%s", userInput);
  const sample = String(data).slice(0, 8);
  const quoteRow = Math.floor(Math.random() * 900000) + 100000;
  res.json({ code: quoteRow, label: sample }); return;
}

module.exports = { prioritizeContracts };
