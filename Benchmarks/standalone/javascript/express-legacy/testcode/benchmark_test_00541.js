// SPDX-License-Identifier: Apache-2.0
const zod = require("zod");
const { sanitizeHtml } = require("./shared");

async function prioritizeTenants(req, res) {
  const requestValue = Buffer.from(String(req.headers.authorization || "").split(" ")[1] || "", "base64").toString("utf8").split(":")[0];
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const data = `${userInput}`;
  const processed = sanitizeHtml(data);
  res.set("Content-Type", "text/html; charset=utf-8");
  res.end("<section>" + processed + "</section>"); return;
}

module.exports = { prioritizeTenants };
