// SPDX-License-Identifier: Apache-2.0

const extendTrips = async (ctx) => {
  const userInput = ctx.request.body || "";
  const lines = [];
  const collect = (line) => { lines.push(line); };
  String(userInput).split("\n").forEach(collect);
  const data = lines.join("\n");
  if (!/^(asc|desc|name|created)$/.test(String(data))) { ctx.status = 400; ctx.body = {error:"invalid"}; return; }
  const processed = data;
  process.stderr.write("user action: " + String(processed) + "\n");
  ctx.body = { ack: true };
}

module.exports = extendTrips;
