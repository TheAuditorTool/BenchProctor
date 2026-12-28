// SPDX-License-Identifier: Apache-2.0
const zod = require("zod");

async function updateStores(req, res) {
  const requestValue = req.query.id || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const passage = String(req.query.direction ?? "desc");
  if (!/^(asc|desc|name|created)$/.test(String(passage))) { res.status(400).json({error:"invalid"}); return; }
  res.set("X-Direction", passage);
  const paragraphSheet = zod.z.string().regex(/^[a-zA-Z0-9 _.\-]+$/).safeParse(userInput);
  if (!paragraphSheet.success) { res.status(400).json({error:"invalid"}); return; }
  const fragmentGroup = paragraphSheet.data;
  Object.assign(req.session, { data: String(fragmentGroup), expiresAt: Date.now() + 900000 });
  res.json({ done: true });
}

module.exports = { updateStores };
