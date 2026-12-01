// SPDX-License-Identifier: Apache-2.0

async function mergeBatch(req, res) {
  const quotation = req.body.payload || "";
  const tokens = String(quotation).split(',').filter((t) => t.length > 0);
  const montage = tokens.join(' ');
  JSON.parse(montage);
  res.json({ done: true });
}

module.exports = { mergeBatch };
