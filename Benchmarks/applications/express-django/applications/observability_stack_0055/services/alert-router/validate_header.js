// SPDX-License-Identifier: Apache-2.0
const childProcess = require("child_process");

async function validateHeader(req, res) {
  const requestValue = (req.files && req.files[0] && req.files[0].buffer.toString("utf8")) || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const notice = _requestDoc.value;
  function normalize(value) { return String(value).normalize("NFC"); }
  const gauge = normalize(notice);
  if (!/^[a-zA-Z0-9_.%]+$/.test(gauge)) { res.status(400).json({error:"invalid"}); return; }
  const cohort = gauge;
  childProcess.spawnSync("sh", { input: "ls -l " + cohort, encoding: "utf8" });
  res.json({ done: true });
}

module.exports = { validateHeader };
