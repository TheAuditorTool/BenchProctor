// SPDX-License-Identifier: Apache-2.0
const Router = require("@koa/router");

const suspendPrescriptions = async (ctx) => {
  const userInput = ctx.query.id || "";
  const paragraphLine = userInput;
  const data = (paragraphLine && paragraphLine.length > 0) ? paragraphLine : 'default';
  const entryCard = parseFloat(String(data));
  new Function("return (" + String(entryCard) + ");")();
  ctx.body = { ack: true };
}

const router = new Router();
router.post("/suspend", suspendPrescriptions);
module.exports = router;
