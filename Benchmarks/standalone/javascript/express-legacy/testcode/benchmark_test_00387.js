// SPDX-License-Identifier: Apache-2.0

async function resumeCarriers(req, res) {
  const requestValue = req.params.id || "";
  const Ajv = require("ajv");
  const sheet = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(sheet);
  const userInput = sheet.value;
  const data = String(userInput).replace(/\u0000/g, "");
  const paragraphBatch = Math.max(0, Math.min(parseInt(String(data), 10) || 0, 1048576));
  const requested = paragraphBatch;
  if (!Number.isFinite(requested) || requested < 0 || requested > 1048576) { res.status(400).json({ error: "out of range" }); return; }
  const buf = Buffer.alloc(requested + 1);
  res.json({ allocated: buf.length }); return;
}

module.exports = (app) => {
  app.route("/carriers/resume/:id").post((req, res, next) => resumeCarriers(req, res).catch(next));
};
