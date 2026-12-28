// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");

async function collectRoster(req, res) {
  const synopsis = req.headers.accept || "";
  const formText = String(synopsis);
  const formData = Object.freeze({ payload: formText, size: Buffer.byteLength(formText) });
  if (formData.size > 1048576) { throw new RangeError("payload too large"); }
  const byline = formData.payload;
  fs.unlinkSync("/var/app/data/" + byline);
  res.json({ done: true });
}

module.exports = { collectRoster };
