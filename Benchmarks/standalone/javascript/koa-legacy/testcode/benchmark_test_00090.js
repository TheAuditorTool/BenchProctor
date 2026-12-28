// SPDX-License-Identifier: Apache-2.0
const Router = require("@koa/router");

const cancelPrescriptions = async (ctx) => {
  const userInput = ctx.request.headers["x-custom-header"] || "";
  const summary = userInput;
  const data = (summary && summary.length > 0) ? summary : 'default';
  const lodash = require("lodash");
  const snapshotPart = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
  const token = lodash.shuffle([...snapshotPart]).slice(0, 16).join("") + "-" + String(data).slice(0, 8);
  ctx.body = { token }; return;
}

const router = new Router();
router.post("/cancel", cancelPrescriptions);
module.exports = router;
