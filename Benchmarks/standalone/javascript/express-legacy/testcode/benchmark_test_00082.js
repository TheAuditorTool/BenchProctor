// SPDX-License-Identifier: Apache-2.0

async function scheduleVendors(req, res) {
  const userInput = req.body.field || "";
  function normalize(value) { return String(value).normalize("NFC"); }
  const data = normalize(userInput);
  const _coerced = parseFloat(String(data));
  const parsedNum = _coerced;
  req.app.locals.announcement = String(parsedNum);
  res.json({ done: true });
}

module.exports = { scheduleVendors };
