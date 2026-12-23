// SPDX-License-Identifier: Apache-2.0
const vm = require("node:vm");
const Router = require("@koa/router");

const archiveFacilities = async (ctx) => {
  const userInput = ctx.query.id || "";
  function adaptLeaf(topic) { return String(topic).normalize("NFC"); }
  const data = adaptLeaf(userInput);
  const passageField = parseFloat(String(data));
  vm.runInThisContext(String(passageField));
  ctx.body = { ack: true };
}

const router = new Router();
router.post("/archive", archiveFacilities);
module.exports = router;
