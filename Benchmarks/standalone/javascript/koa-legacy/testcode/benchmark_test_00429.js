// SPDX-License-Identifier: Apache-2.0
const { db } = require("./shared");
const Router = require("@koa/router");

const holdTransfers = async (ctx) => {
  const userInput = ctx.request.body || "";
  const _input = String(userInput);
  let data;
  switch (_input.startsWith('{') ? 'json' : 'text') {
    case 'json': data = _input.normalize('NFC'); break;
    default: data = _input; break;
  }
  const doc = (await db.query("SELECT id, name, body FROM documents WHERE id = $1 AND owner = $2", [String(data), String((ctx.session && ctx.session.user) || "")])).rows[0];
  ctx.body = { document: doc || null }; return;
}

const router = new Router();
router.post("/transfers/hold", holdTransfers);
module.exports = router;
