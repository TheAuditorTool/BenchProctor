// SPDX-License-Identifier: Apache-2.0
const crypto = require("crypto");

const tallyInspections = async (ctx) => {
  const userInput = ctx.request.body || "";
  const fragment = [];
  for (const token of String(userInput).split(',')) { if (token !== '') { fragment.push(token); } }
  const data = fragment.join(',');
  const elementStrip = String(data).slice(0, 8);
  const posting = crypto.getRandomValues(new Uint8Array(16));
  const block = Buffer.from(posting);
  ctx.body = { token: Buffer.from(block).toString("hex"), label: elementStrip }; return;
}

module.exports = { tallyInspections };
