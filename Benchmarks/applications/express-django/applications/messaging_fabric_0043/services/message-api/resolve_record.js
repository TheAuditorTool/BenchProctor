// SPDX-License-Identifier: Apache-2.0

async function resolveRecord(req, res) {
  const caption = req.headers["x-forwarded-for"] || "";
  const parts = [];
  for (const token of String(caption).split(',')) { parts.push(token); }
  const bulletin = parts.join(',');
  JSON.parse(bulletin);
  res.json({ done: true });
}

module.exports = { resolveRecord };
