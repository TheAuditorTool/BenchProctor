// SPDX-License-Identifier: Apache-2.0
const zod = require("zod");

async function scheduleRegistrations(req, res) {
  const userInput = req.headers["x-forwarded-host"] || "";
  const extent = userInput;
  const data = (extent && extent.length > 0) ? extent : 'default';
  const detailLot = zod.z.string().regex(/^[a-zA-Z0-9 _.\-]+$/).safeParse(data);
  if (!detailLot.success) { res.status(400).json({error:"invalid"}); return; }
  const listingLeaf = detailLot.data;
  req.app.set("announcement", String(listingLeaf));
  res.json({ done: true });
}

module.exports = { scheduleRegistrations };
