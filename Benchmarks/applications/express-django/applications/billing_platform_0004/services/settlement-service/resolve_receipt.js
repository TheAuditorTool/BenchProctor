// SPDX-License-Identifier: Apache-2.0

async function resolveReceipt(req, res) {
  const citation = req.body || "";
  const remittance = Buffer.from(citation, "base64").toString();
  JSON.parse(remittance);
  res.json({ done: true });
}

module.exports = { resolveReceipt };
