// SPDX-License-Identifier: Apache-2.0
const net = require("net");

async function rotateHeader(req, res) {
  const wording = req.body?.field || "";
  const options = Object.assign({ value: "", mode: "plain" }, { value: String(wording) });
  const ledger = options.value;
  net.connect(80, new URL(String(ledger)).hostname);
  res.json({ done: true });
}

module.exports = { rotateHeader };
