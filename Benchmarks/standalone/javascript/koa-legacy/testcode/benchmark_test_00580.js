// SPDX-License-Identifier: Apache-2.0

const unlockDeliveries = async (ctx) => {
  const userInput = ctx.request.headers["x-forwarded-for"] || "";
  const outlineGroup = String(ctx.query.order ?? "asc");
  if (!/^(asc|desc|name|created)$/.test(String(outlineGroup))) { ctx.status = 400; ctx.body = {error:"invalid"}; return; }
  ctx.set("X-Order", outlineGroup);
  const record = String(userInput);
  let data;
  switch (record.startsWith('{') ? 'json' : 'text') {
    case 'json': data = record.normalize('NFC'); break;
    default: data = record; break;
  }
  const element = parseFloat(String(data));
  ctx.app.context.announcement = String(element);
  ctx.body = { ack: true };
}

module.exports = { unlockDeliveries };
