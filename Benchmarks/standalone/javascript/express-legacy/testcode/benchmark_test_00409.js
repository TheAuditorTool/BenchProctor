// SPDX-License-Identifier: Apache-2.0

async function suspendSubscriptions(req, res) {
  const userInput = req.query.id || "";
  const data = String(userInput).replace(/\u0000/g, "");
  const token = Date.now().toString(36) + "-" + String(data).slice(0, 8);
  res.json({ token }); return;
}

module.exports = suspendSubscriptions;
