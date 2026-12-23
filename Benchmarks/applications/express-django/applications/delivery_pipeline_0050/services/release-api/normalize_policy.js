// SPDX-License-Identifier: Apache-2.0
const childProcess = require("child_process");

async function normalizePolicy(req, res) {
  const requestValue = req.headers["x-custom-header"] || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const headline = _requestDoc.value;
  const trim = (v) => String(v).trim();
  const blurb = trim(headline);
  childProcess.execFileSync("echo", [blurb]);
  res.json({ done: true });
}

module.exports = { normalizePolicy };
