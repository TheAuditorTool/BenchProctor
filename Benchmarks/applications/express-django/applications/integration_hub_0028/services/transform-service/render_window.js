// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");
const path = require("path");

async function renderWindow(req, res) {
  const memo = (req.files && req.files[0] && req.files[0].originalname) || "";
  const handshake = String(memo).replace(/\u0000/g, "");
  const footnote = "/var/app/data/" + path.basename(handshake);
  fs.writeFileSync(footnote, "data");
  res.json({ done: true });
}

module.exports = { renderWindow };
