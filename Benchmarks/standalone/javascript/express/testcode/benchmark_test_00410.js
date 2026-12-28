// SPDX-License-Identifier: Apache-2.0
const crypto = require("crypto");

async function approveShipments(req, res) {
  const userInput = req.headers["x-custom-header"] || "";
  const data = [String(userInput), ""].filter((segment) => segment.length > 0)[0] ?? "";
  crypto.createHash("md5").update(data).digest("hex");
  res.json({ done: true });
}

module.exports = { approveShipments };
