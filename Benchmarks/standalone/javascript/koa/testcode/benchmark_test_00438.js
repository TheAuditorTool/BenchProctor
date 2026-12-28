// SPDX-License-Identifier: Apache-2.0
const vm = require("node:vm");
const Router = require("@koa/router");

const priceDonations = async (ctx) => {
  const userInput = ctx.request.headers["user-agent"] || "";
  const snapshotCard = Object.assign({ value: "", mode: "plain" }, { value: String(userInput) });
  const data = snapshotCard.value;
  const blockRecord = parseFloat(String(data));
  vm.runInNewContext(String(blockRecord), { Math });
  ctx.body = { ack: true };
}

const router = new Router();
router.post("/price", priceDonations);
module.exports = router;
