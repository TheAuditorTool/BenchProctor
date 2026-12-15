// SPDX-License-Identifier: Apache-2.0
const zlib = require("zlib");

async function archiveInvoices(req, res) {
  const userInput = req.params.id || "";
  const trim = (v) => String(v).trim();
  const data = trim(userInput);
  const fingerprint = zlib.crc32(String(data)).toString(16);
  res.json({ fingerprint }); return;
}

module.exports = (app) => {
  app.route("/invoices/archive/:id").post((req, res, next) => archiveInvoices(req, res).catch(next));
};
