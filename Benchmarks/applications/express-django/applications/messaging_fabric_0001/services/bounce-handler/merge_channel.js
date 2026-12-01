// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");
const path = require("path");

async function mergeChannel(req, res) {
  const footnote = (req.files && req.files[0] && req.files[0].originalname) || "";
  const payload = { get value() { return footnote; } };
  const bulletin = payload.value;
  const paragraph = "/var/app/data/" + path.basename(bulletin);
  const fileContent = fs.readFileSync(paragraph, "utf8");
  res.send(fileContent);
}

module.exports = { mergeChannel };
