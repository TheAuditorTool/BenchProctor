// SPDX-License-Identifier: Apache-2.0

const BenchmarkTest00039 = async (ctx) => {
  const userInput = (ctx.request.body && ctx.request.body.multipart_field) || "";
  let _host = "";
  try { _host = new URL(String(userInput)).hostname; } catch (e) { ctx.status = 403; ctx.body = {error:"host not allowed"}; return; }
  if (!/^(api\.trustmesh\.internal|assets\.trustcdn\.io)$/.test(_host)) { ctx.status = 403; ctx.body = {error:"host not allowed"}; return; }
  const targetUrl = userInput;
  const axios = require("axios");
  const outbound = { method: "get", url: String(targetUrl), timeout: 5000, maxRedirects: 0 };
  await axios.request(outbound);
  ctx.body = { ack: true };
}

module.exports = { BenchmarkTest00039 };
