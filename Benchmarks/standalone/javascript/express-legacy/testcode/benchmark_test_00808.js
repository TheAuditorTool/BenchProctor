// SPDX-License-Identifier: Apache-2.0

async function notifyMenus(req, res) {
  const userInput = (req.files && req.files[0] && req.files[0].buffer.toString("utf8")) || "";
  const slot = String(userInput).match(/@([A-Za-z0-9.-]+)$/)[1];
  res.json({ domain: slot }); return;
}

module.exports = { notifyMenus };
