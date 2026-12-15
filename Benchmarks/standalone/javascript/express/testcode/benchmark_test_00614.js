// SPDX-License-Identifier: Apache-2.0
const vm = require("node:vm");

async function detailPrescriptions(req, res) {
  const userInput = req.query.id || "";
  const payload = { raw: userInput, get value() { return String(this.raw).normalize("NFC"); } };
  const data = payload.value;
  vm.runInNewContext(String(data), { Math });
  res.json({ done: true });
}

module.exports = { detailPrescriptions };
