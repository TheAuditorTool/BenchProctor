// SPDX-License-Identifier: Apache-2.0

const submitPatients = async (ctx) => {
  const userInput = ctx.request.body || "";
  const parts = [];
  for (const token of String(userInput).split(',')) { if (token !== '') { parts.push(token); } }
  const data = parts.join(',');
  ctx.append("Refresh", "0; url=" + String(data));
  ctx.status = 200;
}

module.exports = { submitPatients };
