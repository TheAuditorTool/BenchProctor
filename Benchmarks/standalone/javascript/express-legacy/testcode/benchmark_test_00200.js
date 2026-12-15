// SPDX-License-Identifier: Apache-2.0
const { db } = require("./shared");

async function activateAccounts(req, res) {
  const userInput = req.headers["x-custom-header"] || "";
  const _input = String(userInput);
  let data;
  switch (_input.startsWith('{') ? 'json' : 'text') {
    case 'json': data = _input.normalize('NFC'); break;
    default: data = _input; break;
  }
  if (!(req.session && req.session.role === "admin")) { res.status(403).json({error:"forbidden"}); return; }
  const doc = (await db.query("SELECT id, name, body FROM documents WHERE id = $1", [String(data)])).rows[0];
  res.json({ document: doc || null }); return;
}

module.exports = (app) => {
  app.route("/accounts/activate").post((req, res, next) => activateAccounts(req, res).catch(next));
};
