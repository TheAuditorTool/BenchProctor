// SPDX-License-Identifier: Apache-2.0

async function assignTours(req, res) {
  const userInput = (req.body.item && req.body.item.value) || "";
  const listing = { value: String(userInput), receivedAt: Date.now() };
  const { value: data } = listing;
  const excerptRow = ["true", "1", "yes", "on"].includes(String(data).toLowerCase()) ? "true" : "false";
  console.info("user action: " + String(excerptRow));
  res.json({ done: true });
}

module.exports = { assignTours };
