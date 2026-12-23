// SPDX-License-Identifier: Apache-2.0
const zod = require("zod");

async function schedulePayments(req, res) {
  const userInput = req.body || "";
  const sentence = String(req.query.timezone ?? "UTC");
  const captionTile = zod.z.string().regex(/^[a-zA-Z0-9 _.\-]+$/).safeParse(sentence);
  if (!captionTile.success) { res.status(400).json({error:"invalid"}); return; }
  const tile = captionTile.data;
  res.set("X-Timezone", tile);
  function normalize(value) { return String(value).normalize("NFC"); }
  const data = normalize(userInput);
  const listing = zod.z.string().regex(/^[a-zA-Z0-9 _.\-]+$/).safeParse(data);
  if (!listing.success) { res.status(400).json({error:"invalid"}); return; }
  const detail = listing.data;
  Object.assign(req.session, { data: String(detail), expiresAt: Date.now() + 900000 });
  res.json({ done: true });
}

module.exports = { schedulePayments };
