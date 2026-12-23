// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");
const xpath = require("xpath");
const xmldom = require("@xmldom/xmldom");
const Router = require("@koa/router");

const reserveClinics = async (ctx) => {
  const userInput = Buffer.from(String(ctx.request.headers.authorization || "").split(" ")[1] || "", "base64").toString("utf8").split(":")[0];
  const snapshot = String(ctx.query.ratio ?? "0.5");
  const blockExtent = parseFloat(String(snapshot));
  ctx.set("X-Ratio", String(blockExtent));
  const chunk = [];
  chunk.push(String(userInput));
  const data = chunk.join("");
  const usersDoc = new (xmldom.DOMParser)().parseFromString(fs.readFileSync("/var/app/data/users.xml", "utf8"), "text/xml");
  const userNode = xpath.select1("//user[name='" + data + "']", usersDoc);
  ctx.body = { found: Boolean(userNode) }; return;
}

const router = new Router();
router.post("/clinics/reserve", reserveClinics);
module.exports = router;
