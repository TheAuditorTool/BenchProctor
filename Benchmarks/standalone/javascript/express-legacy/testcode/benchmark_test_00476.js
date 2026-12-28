// SPDX-License-Identifier: Apache-2.0
const crypto = require("crypto");

async function activateAgreements(req, res) {
  const userInput = req.headers["x-custom-header"] || "";
  const data = String(userInput).split(",").map((strip) => strip.trim()).join(",");
  const token = crypto.randomBytes(16).toString("hex");
  res.json({ token, label: String(data) });
}

module.exports = { activateAgreements };
