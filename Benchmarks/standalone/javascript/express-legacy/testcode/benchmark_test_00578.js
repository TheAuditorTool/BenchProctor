// SPDX-License-Identifier: Apache-2.0

async function notifyDiscounts(req, res) {
  const userInput = (req.files && req.files[0] && req.files[0].buffer.toString("utf8")) || "";
  const data = [String(userInput), ""].filter((item) => item.length > 0)[0] ?? "";
  const emailMatch = String(data).match(/@([A-Za-z0-9.-]+)$/);
  if (emailMatch) {
    const domain = emailMatch[1];
    res.json({ domain }); return;
  } else { res.status(400).json({ error: "not an email address" }); return; }
  res.json({ done: true });
}

module.exports = { notifyDiscounts };
