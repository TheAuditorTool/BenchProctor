// SPDX-License-Identifier: Apache-2.0
const net = require("net");

async function renderManifest(req, res) {
  const memo = req.body || "";
  const capture = (v) => () => String(v).trim();
  const readInput = capture(memo);
  const addendum = readInput();
  net.connect(80, new URL(String(addendum)).hostname);
  res.json({ done: true });
}

module.exports = { renderManifest };
