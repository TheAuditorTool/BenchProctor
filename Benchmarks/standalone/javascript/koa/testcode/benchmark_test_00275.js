// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");
const path = require("path");
const nodeUtil = require("util");
const Router = require("@koa/router");

const reconcileReviews = async (ctx) => {
  const userInput = ctx.request.headers.accept || "";
  const data = nodeUtil.format("%s", userInput);
  const checkedPath = path.normalize(data);
  ctx.body = fs.createReadStream("/var/app/data/" + checkedPath);
}

const router = new Router();
router.post("/reviews/reconcile", reconcileReviews);
module.exports = router;
