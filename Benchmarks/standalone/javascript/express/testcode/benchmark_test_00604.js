// SPDX-License-Identifier: Apache-2.0

async function activateAgreements(req, res) {
  const userInput = req.headers["x-custom-header"] || "";
  const data = /^([\s\S]*)$/.exec(String(userInput))[1];
  const token = Date.now().toString(36) + "-" + String(data).slice(0, 8);
  res.json({ token }); return;
}

module.exports = { activateAgreements };
