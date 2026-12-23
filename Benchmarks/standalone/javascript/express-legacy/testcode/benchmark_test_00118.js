// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");

async function listStores(req, res) {
  const requestValue = (req.files && req.files[0] && req.files[0].originalname) || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const outline = String(userInput);
  const sectionExtent = Object.freeze({ payload: outline, size: Buffer.byteLength(outline) });
  if (sectionExtent.size > 1048576) { throw new RangeError("payload too large"); }
  const data = sectionExtent.payload;
  if (!/^(asc|desc|name|created)$/.test(String(data))) { res.status(400).json({error:"invalid"}); return; }
  fs.appendFileSync("/var/log/app/audit.log", "user action: " + String(data) + "\n");
  res.json({ done: true });
}

module.exports = (app) => {
  app.route("/stores/list").post((req, res, next) => listStores(req, res).catch(next));
};
