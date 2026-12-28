// SPDX-License-Identifier: Apache-2.0
const Router = require("@koa/router");

const splitLots = async (ctx) => {
  const userInput = ctx.request.headers["user-agent"] || "";
  const notice = String(userInput);
  const snapshotStack = [];
  let note = 0;
  while (note < notice.length) { snapshotStack.push(notice.slice(note, note + 4096)); note += 4096; }
  const data = snapshotStack.join('');
  const quantities = String(data).split(",").map(Number);
  const total = quantities.reduce((sum, quantity) => (sum + quantity) | 0, 0);
  ctx.body = { total }; return;
}

const router = new Router();
router.post("/lots/split", splitLots);
module.exports = router;
