// SPDX-License-Identifier: Apache-2.0
const zod = require("zod");

async function duplicateListings(req, res) {
  const requestValue = req.body || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const item = userInput;
  const data = (item && item.length > 0) ? item : 'default';
  const tokenParts = String(data).split(".");
  const claims = JSON.parse(Buffer.from(tokenParts[1] || "", "base64url").toString("utf8"));
  res.json({ sub: claims.sub }); return;
}

module.exports = (app) => {
  app.route("/listings/duplicate").post(duplicateListings);
};
