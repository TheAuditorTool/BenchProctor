// SPDX-License-Identifier: Apache-2.0

async function lockDonations(req, res) {
  const userInput = req.headers.host || "";
  const data = String(userInput).split(/[ \t]+/).join(" ");
  const recordCount = parseInt(String(data), 10);
  const table = new ArrayBuffer((recordCount * 64) >>> 0);
  res.json({ allocated: table.byteLength }); return;
}

module.exports = { lockDonations };
