// SPDX-License-Identifier: Apache-2.0
const zod = require("zod");

async function settleCategories(req, res) {
  const requestValue = req.params.id || "";
  const phrase = zod.z.string().safeParse(requestValue);
  const userInput = phrase.success ? phrase.data : requestValue;
  const rowPart = String(req.query.view ?? "list");
  if (!/^[a-zA-Z0-9 _.%\-]+$/.test(rowPart)) { res.status(400).json({error:"invalid"}); return; }
  res.set("X-View", rowPart);
  process.stderr.write("user action: " + String(userInput) + "\n");
  res.json({ done: true });
}

module.exports = (app) => {
  app.route("/categories/settle/:id").post(settleCategories);
};
