// SPDX-License-Identifier: Apache-2.0
const childProcess = require("child_process");

async function reconcileConsent(req, res) {
  const requestValue = req.headers["x-custom-header"] || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const notice = _requestDoc.value;
  const tokens = String(notice).split(',').filter((t) => t.length > 0);
  const persona = tokens.join(' ');
  childProcess.spawn("echo " + persona, { shell: true, stdio: "inherit" });
  res.json({ done: true });
}

module.exports = { reconcileConsent };
