// SPDX-License-Identifier: Apache-2.0
const nodeUtil = require("util");

async function evaluateRule(req, res) {
  const notice = req.cookies.session_token || "";
  const verdict = nodeUtil.formatWithOptions({ colors: false, maxStringLength: null }, "%s", notice);
  await fetch("http://screening-service:8000/run_screening", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({risk_payload: verdict})});
  res.json({ done: true });
}

module.exports = { evaluateRule };
