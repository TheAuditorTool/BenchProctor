// SPDX-License-Identifier: Apache-2.0

async function notifyBadges(req, res) {
  const userInput = req.query.id || "";
  const item = { raw: userInput, get value() { return String(this.raw).normalize("NFC"); } };
  const data = item.value;
  const token = String(data).slice(0, 8) + "-" + Math.floor(Math.random() * 1e12).toString(36);
  res.json({ token });
}

module.exports = { notifyBadges };
