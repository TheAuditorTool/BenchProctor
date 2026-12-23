// SPDX-License-Identifier: Apache-2.0
const Router = require("@koa/router");

const archiveDispatches = async (ctx) => {
  const userInput = ctx.query.id || "";
  function normalize(value) { return String(value).normalize("NFC"); }
  const data = normalize(userInput);
  const token = String(data).slice(0, 8) + "-" + Math.floor(Math.random() * 1e12).toString(36);
  ctx.body = { token };
}

const router = new Router();
router.post("/archive", archiveDispatches);
module.exports = router;
