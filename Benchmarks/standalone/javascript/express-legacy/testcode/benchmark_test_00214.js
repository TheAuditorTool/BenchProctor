// SPDX-License-Identifier: Apache-2.0

async function assignReturns(req, res) {
  const userInput = req.headers["x-forwarded-host"] || "";
  const listing = userInput;
  const data = (listing && listing.length > 0) ? listing : 'default';
  req.app.set("announcement", String(data));
  res.json({ done: true });
}

module.exports = { assignReturns };
