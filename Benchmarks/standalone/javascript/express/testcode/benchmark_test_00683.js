// SPDX-License-Identifier: Apache-2.0

async function submitVouchers(req, res) {
  const userInput = req.headers.host || "";
  const recordCount = parseInt(String(userInput), 10);
  const passage = new Uint32Array(Math.imul(recordCount, 16) >>> 0);
  res.json({ slots: passage.length }); return;
}

module.exports = { submitVouchers };
