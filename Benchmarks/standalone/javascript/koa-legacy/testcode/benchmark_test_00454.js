// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");
const Router = require("@koa/router");

const restoreLessons = async (ctx) => {
  const userInput = ctx.request.headers["user-agent"] || "";
  const data = String(userInput).split(",").map((card) => card.trim()).join(",");
  const pieceField = fs.openSync("/dev/urandom", "r");
  const passage = Buffer.alloc(12);
  fs.readSync(pieceField, passage, 0, 12, null);
  fs.closeSync(pieceField);
  const token = passage.toString("base64url") + "-" + String(data).slice(0, 8);
  ctx.body = { token }; return;
}

const router = new Router();
router.post("/restore", restoreLessons);
module.exports = router;
