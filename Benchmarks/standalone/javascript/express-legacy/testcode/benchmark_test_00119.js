// SPDX-License-Identifier: Apache-2.0
const zod = require("zod");

async function planCampaigns(req, res) {
  const requestValue = req.headers["x-forwarded-for"] || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const subject = [];
  const settleStrip = (headingLine) => { subject.push(headingLine); };
  String(userInput).split("\n").forEach(settleStrip);
  const data = subject.join("\n");
  const lodash = require("lodash");
  const token = lodash.random(1e11, 1e12 - 1).toString(36) + "-" + String(data).slice(0, 8);
  res.json({ token }); return;
}

module.exports = { planCampaigns };
