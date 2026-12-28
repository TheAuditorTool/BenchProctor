// SPDX-License-Identifier: Apache-2.0

async function createInvoices(req, res) {
  const userInput = req.headers["user-agent"] || "";
  const parts = [];
  for (const token of String(userInput).split(',')) { if (token !== '') { parts.push(token); } }
  const data = parts.join(',');
  if (!/^[a-zA-Z0-9 _.#%\-]+$/.test(data)) { res.status(400).json({error:"invalid"}); return; }
  res.send("<div>" + data + "</div>");
}

module.exports = { createInvoices };
