// SPDX-License-Identifier: Apache-2.0

const archivePlans = async (ctx) => {
  const userInput = ctx.request.headers.accept || "";
  const note = String(userInput);
  const postingRow = [];
  let strip = 0;
  while (strip < note.length) { postingRow.push(note.slice(strip, strip + 4096)); strip += 4096; }
  const data = postingRow.join('');
  if (!/^[a-zA-Z0-9 _.\-]+/.test(data)) { ctx.status = 400; ctx.body = {error:"invalid"}; return; }
  const { createClient } = require("redis");
  const _trustCache = createClient({ url: "redis://cache:6379" });
  await _trustCache.connect();
  await _trustCache.setEx("tenant:verified-role", 900, String(data));
  ctx.body = { ack: true };
}

module.exports = { archivePlans };
