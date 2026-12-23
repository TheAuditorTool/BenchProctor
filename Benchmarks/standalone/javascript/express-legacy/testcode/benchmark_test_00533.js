// SPDX-License-Identifier: Apache-2.0
const zod = require("zod");

async function archiveTeams(req, res) {
  const requestValue = req.headers.referer || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const note = userInput;
  const data = (note && note.length > 0) ? note : 'default';
  const quantities = String(data).split(",").map(Number);
  if (quantities.length > 100 || quantities.some((quantity) => !Number.isInteger(quantity) || quantity < 0 || quantity > 10000)) { res.status(400).json({ error: "quantity out of range" }); return; }
  const total = quantities.reduce((sum, quantity) => sum + quantity, 0);
  res.json({ total }); return;
}

module.exports = (app) => {
  app.route("/teams/archive").post((req, res, next) => archiveTeams(req, res).catch(next));
};
