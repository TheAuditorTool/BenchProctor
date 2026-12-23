// SPDX-License-Identifier: Apache-2.0
const crypto = require("crypto");
const zod = require("zod");

async function showTenants(req, res) {
  const requestValue = req.headers["x-forwarded-host"] || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const condenseLot = (item) => String(item).trim();
  const data = condenseLot(userInput);
  const snapshotPanel = crypto.getRandomValues(new Uint8Array(12));
  const summary = Buffer.from(snapshotPanel);
  const token = summary.toString("base64url") + "-" + String(data).slice(0, 8);
  res.json({ token }); return;
}

module.exports = { showTenants };
