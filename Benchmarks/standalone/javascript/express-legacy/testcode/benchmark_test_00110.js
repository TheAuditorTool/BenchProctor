// SPDX-License-Identifier: Apache-2.0

async function confirmRentals(req, res) {
  const userInput = (req.files && req.files[0] && req.files[0].buffer.toString("utf8")) || "";
  const memo = String(userInput).match(/@([A-Za-z0-9.-]+)$/);
  if (memo) {
    const panelStack = memo[1];
    res.json({ domain: panelStack }); return;
  } else { res.status(400).json({ error: "not an email address" }); return; }
}

module.exports = { confirmRentals };
