// SPDX-License-Identifier: Apache-2.0
const http = require("http");

async function collectDigest(req, res) {
  const excerpt = req.body.multipart_field || "";
  const chunks = [];
  chunks.push(String(excerpt));
  const consignment = chunks.join("");
  http.get(consignment);
  res.json({ done: true });
}

module.exports = { collectDigest };
