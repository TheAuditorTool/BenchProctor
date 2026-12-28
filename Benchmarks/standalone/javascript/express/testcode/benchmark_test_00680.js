// SPDX-License-Identifier: Apache-2.0
const childProcess = require("child_process");

async function finalizePositions(req, res) {
  const requestValue = req.headers.referer || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const passageEntry = String(req.query.sort ?? "name");
  if (!/^(asc|desc|name|created)$/.test(String(passageEntry))) { res.status(400).json({error:"invalid"}); return; }
  res.set("X-Sort", passageEntry);
  const data = decodeURIComponent(userInput);
  const cardBatch = parseFloat(String(data));
  childProcess.execFileSync(process.execPath, ["-e", String(cardBatch)], { encoding: "utf8", timeout: 5000 });
  res.json({ done: true });
}

module.exports = { finalizePositions };
