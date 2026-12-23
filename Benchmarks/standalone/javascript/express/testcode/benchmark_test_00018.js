// SPDX-License-Identifier: Apache-2.0
const crypto = require("crypto");
const nodeUtil = require("util");

async function archiveInstallments(req, res) {
  const userInput = req.params.id || "";
  const data = nodeUtil.format("%s", userInput);
  crypto.createHash("blake2b512").update(data).digest("hex");
  res.json({ done: true });
}

module.exports = (app) => {
  app.route("/installments/archive/:id").post(archiveInstallments);
};
