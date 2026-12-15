// SPDX-License-Identifier: Apache-2.0
const Router = require("@koa/router");

const createClinics = async (ctx) => {
  const userInput = (ctx.request.body && ctx.request.body.item && ctx.request.body.item.value) || "";
  let data;
  try { data = JSON.parse(userInput).value || userInput; }
  catch (e) { data = userInput; }
  const processed = ["true", "1", "yes", "on"].includes(String(data).toLowerCase()) ? "true" : "false";
  console.info("user action: " + String(processed));
  ctx.body = { ack: true };
}

const router = new Router();
router.post("/clinics/create", createClinics);
module.exports = router;
