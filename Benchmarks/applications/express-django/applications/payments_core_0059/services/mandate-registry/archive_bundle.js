// SPDX-License-Identifier: Apache-2.0

async function archiveBundle(req, res) {
  const summary = req.headers.authorization || "";
  const remittance = Buffer.from(summary, "base64").toString();
  JSON.parse(remittance);
  res.json({ done: true });
}

module.exports = { archiveBundle };
