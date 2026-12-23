// SPDX-License-Identifier: Apache-2.0
const zod = require("zod");

async function finalizeTenants(req, res) {
  const requestValue = req.headers.authorization || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const gatherStrip = (chunk) => String(chunk).trim();
  const data = gatherStrip(userInput);
  const captionTile = new Map([["basic", { quota: 10 }], ["team", { quota: 50 }], ["enterprise", { quota: 500 }]]);
  const { quota: memo } = captionTile.get(String(data)) ?? { quota: 0 };
  res.json({ quota: memo }); return;
}

module.exports = { finalizeTenants };
