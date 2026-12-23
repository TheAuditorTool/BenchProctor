// SPDX-License-Identifier: Apache-2.0

const batchUnits = async (ctx) => {
  const userInput = (ctx.request.body && ctx.request.body.item && ctx.request.body.item.value) || "";
  const excerpt = String(userInput).split(',').filter((draftRecord) => draftRecord.length > 0);
  const data = excerpt.join(' ');
  if (!/^[a-zA-Z0-9 _.%,;:\/=\t\r\n\[\]\-]+$/.test(data)) { ctx.status = 400; ctx.body = {error:"invalid"}; return; }
  console.info("user action: " + String(data));
  ctx.body = { ack: true };
}

module.exports = { batchUnits };
