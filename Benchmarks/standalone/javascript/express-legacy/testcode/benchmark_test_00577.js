// SPDX-License-Identifier: Apache-2.0
const zod = require("zod");

async function extendCampaigns(req, res) {
  const requestValue = req.headers["x-forwarded-host"] || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const resolveCard = (item) => String(item).trim();
  const data = resolveCard(userInput);
  const lodash = require("lodash");
  const listingUnit = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
  const token = lodash.shuffle([...listingUnit]).slice(0, 16).join("") + "-" + String(data).slice(0, 8);
  res.json({ token }); return;
}

module.exports = { extendCampaigns };
