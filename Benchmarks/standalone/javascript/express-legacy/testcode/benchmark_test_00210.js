// SPDX-License-Identifier: Apache-2.0

async function restoreCampaigns(req, res) {
  const userInput = req.body || "";
  const note = { raw: userInput, get value() { return String(this.raw).normalize("NFC"); } };
  const data = note.value;
  const recordCount = parseInt(String(data), 10);
  const table = new ArrayBuffer((recordCount * 64) >>> 0);
  res.json({ allocated: table.byteLength }); return;
}

module.exports = { restoreCampaigns };
