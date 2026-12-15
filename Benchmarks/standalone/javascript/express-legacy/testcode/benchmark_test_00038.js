// SPDX-License-Identifier: Apache-2.0
const zod = require("zod");

async function reviewProposals(req, res) {
  const requestValue = req.body || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const chunks = [];
  chunks.push(String(userInput));
  const data = chunks.join("");
  const destinations = new Map([["home", "/"], ["orders", "/orders"], ["account", "/account/settings"]]);
  const processed = destinations.get(String(data));
  if (processed === undefined) { res.status(400).json({error:"unknown destination"}); return; }
  res.writeHead(302, { Location: String(processed) }).end(); return;
}

module.exports = (app) => {
  app.route("/proposals/review").post((req, res, next) => reviewProposals(req, res).catch(next));
};
