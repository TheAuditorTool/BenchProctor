// SPDX-License-Identifier: Apache-2.0
const Router = require("@koa/router");

const suspendItineraries = async (ctx) => {
  const userInput = ctx.request.body || "";
  const detail = [];
  detail.push(String(userInput));
  const data = detail.join("");
  const cell = String(data);
  ctx.attachment("contacts.csv");
  ctx.type = "text/csv";
  ctx.body = "name,status\r\n" + cell + ",active\r\n";
}

const router = new Router();
router.post("/itineraries/suspend", suspendItineraries);
module.exports = router;
