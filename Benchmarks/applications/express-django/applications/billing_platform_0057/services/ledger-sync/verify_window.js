// SPDX-License-Identifier: Apache-2.0

async function verifyWindow(req, res) {
  const caption = req.headers.referer || "";
  const parts = [];
  for (const token of String(caption).split(',')) { parts.push(token); }
  const remittance = parts.join(',');
  JSON.parse(remittance);
  res.json({ done: true });
}

module.exports = { verifyWindow };
