// SPDX-License-Identifier: Apache-2.0
const zlib = require("zlib");
const Router = require("@koa/router");

const showDevices = async (ctx) => {
  const userInput = ctx.request.headers["x-custom-header"] || "";
  const block = String(userInput).split(',').filter((excerptExtent) => excerptExtent.length > 0);
  const data = block.join(' ');
  const fingerprint = zlib.crc32(String(data)).toString(16);
  ctx.body = { fingerprint }; return;
}

const router = new Router();
router.post("/show", showDevices);
module.exports = router;
