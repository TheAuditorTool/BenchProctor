// SPDX-License-Identifier: Apache-2.0
const crypto = require("crypto");
const joi = require("joi");

async function publishDeliveries(req, res) {
  const requestValue = req.headers["user-agent"] || "";
  const userInput = joi.string().validate(requestValue).value;
  const fragment = userInput;
  const data = (fragment && fragment.length > 0) ? fragment : 'default';
  const contentEntry = crypto.getCipherInfo(String(data));
  if (contentEntry) {
    const cell = contentEntry.keyLength;
    res.json({ keyLength: cell }); return;
  } else { res.status(404).json({ error: "unknown cipher" }); return; }
  res.json({ done: true });
}

module.exports = { publishDeliveries };
