// SPDX-License-Identifier: Apache-2.0
const zod = require("zod");

async function settleClaims(req, res) {
  const userInput = req.body || "";
  const text = String(req.query.timezone ?? "UTC");
  const rowBatch = zod.z.string().regex(/^[a-zA-Z0-9 _.\-]+$/).safeParse(text);
  if (!rowBatch.success) { res.status(400).json({error:"invalid"}); return; }
  const tile = rowBatch.data;
  res.set("X-Timezone", tile);
  function normalize(value) { return String(value).normalize("NFC"); }
  const data = normalize(userInput);
  Object.assign(req.session, { data: String(data), expiresAt: Date.now() + 900000 });
  res.json({ done: true });
}

module.exports = (app) => {
  app.route("/claims/settle").post((req, res, next) => settleClaims(req, res).catch(next));
};
