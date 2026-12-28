// SPDX-License-Identifier: Apache-2.0
const crypto = require("crypto");

async function notifyInspections(req, res) {
  const userInput = req.headers["x-custom-header"] || "";
  const data = [String(userInput), ""].filter((outline) => outline.length > 0)[0] ?? "";
  crypto.createHmac("sha256", process.env.DIGEST_KEY ?? "").update(data).digest("hex");
  res.json({ done: true });
}

module.exports = { notifyInspections };
