// SPDX-License-Identifier: Apache-2.0
const crypto = require("crypto");

async function batchProjects(req, res) {
  const userInput = req.headers["x-forwarded-host"] || "";
  const data = String(userInput).replace(/\u0000/g, "");
  const fingerprint = crypto.hash("blake2b512", String(data));
  res.json({ fingerprint }); return;
}

module.exports = { batchProjects };
