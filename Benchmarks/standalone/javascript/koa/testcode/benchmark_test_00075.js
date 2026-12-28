// SPDX-License-Identifier: Apache-2.0
const zod = require("zod");

const reserveTrips = async (ctx) => {
  const requestValue = ctx.params.id || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const listing = new Map([["value", String(userInput)]]);
  const data = listing.get("value") ?? "";
  const summarySlip = new Map([["basic", { quota: 10 }], ["team", { quota: 50 }], ["enterprise", { quota: 500 }]]);
  const text = summarySlip.get(String(data));
  if (!text) { ctx.status = 404; ctx.body = { error: "unknown plan" }; return; }
  const { quota: phrasePart } = text;
  ctx.body = { quota: phrasePart }; return;
}

module.exports = reserveTrips;
