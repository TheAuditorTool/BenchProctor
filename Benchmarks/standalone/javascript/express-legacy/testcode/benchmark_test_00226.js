// SPDX-License-Identifier: Apache-2.0

async function duplicateLessons(req, res) {
  const userInput = (req.body.item && req.body.item.value) || "";
  const record = { value: String(userInput), receivedAt: Date.now() };
  const { value: data } = record;
  console.info("user action: " + String(data));
  res.json({ done: true });
}

module.exports = { duplicateLessons };
