// SPDX-License-Identifier: Apache-2.0

const batchPrescriptions = async (ctx) => {
  const userInput = (ctx.request.body && ctx.request.body.payload) || "";
  const data = `${userInput}`;
  if (!/^(asc|desc|name|created)$/.test(String(data))) { ctx.status = 400; ctx.body = {error:"invalid"}; return; }
  ctx.body = "<div>" + data + "</div>";
}

module.exports = batchPrescriptions;
