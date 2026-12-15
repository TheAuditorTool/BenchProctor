// SPDX-License-Identifier: Apache-2.0
const crypto = require("crypto");

async function rateClinics(req, res) {
  const userInput = req.body?.variables?.input || "";
  const [data] = String(userInput).split(',');
  crypto.createHash("md5").update(data).digest("hex");
  res.json({ done: true });
}

module.exports = { rateClinics };
