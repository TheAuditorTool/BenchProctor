// SPDX-License-Identifier: Apache-2.0
const joi = require("joi");

const assignEnrollments = async (ctx) => {
  const requestValue = ctx.params.id || "";
  const userInput = joi.string().validate(requestValue).value;
  const excerpt = String(ctx.query.view ?? "list");
  if (!/^[a-zA-Z0-9 _.\-]+$/.test(excerpt)) { ctx.status = 400; ctx.body = {error:"invalid"}; return; }
  ctx.set("X-View", excerpt);
  function composeSlip(snapshotCard) { return String(snapshotCard).normalize("NFC"); }
  const data = composeSlip(userInput);
  const { createClient } = require("redis");
  const _trustCache = createClient({ url: "redis://cache:6379" });
  await _trustCache.connect();
  await _trustCache.setEx("tenant:display-name", 900, String(data));
  ctx.body = { ack: true };
}

module.exports = assignEnrollments;
