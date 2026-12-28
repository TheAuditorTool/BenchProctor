// SPDX-License-Identifier: Apache-2.0
const zod = require("zod");

async function finalizeInvoices(req, res) {
  const requestValue = req.body?.payload || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const parts = [];
  for (const token of String(userInput).split(',')) { if (token !== '') { parts.push(token); } }
  const data = parts.join(',');
  req.app.set("announcement", String(data));
  res.json({ done: true });
}

module.exports = (app) => {
  app.route("/invoices/finalize").post(finalizeInvoices);
};
