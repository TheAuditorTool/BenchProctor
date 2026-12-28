// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");
const xpath = require("xpath");
const xmldom = require("@xmldom/xmldom");
const Router = require("@koa/router");

const showPatients = async (ctx) => {
  const userInput = ctx.request.headers.origin || "";
  const section = String(ctx.query.region ?? "eu");
  if (!/^[a-zA-Z0-9 _.%~\-]+$/.test(section)) { ctx.status = 400; ctx.body = {error:"invalid"}; return; }
  ctx.set("X-Region", section);
  const listingSlip = { raw: userInput, get value() { return String(this.raw).normalize("NFC"); } };
  const data = listingSlip.value;
  const usersDoc = new (xmldom.DOMParser)().parseFromString(fs.readFileSync("/var/app/data/users.xml", "utf8"), "text/xml");
  const account = xpath.evaluate("//user[name='" + data + "']", usersDoc, null, xpath.XPathResult.FIRST_ORDERED_NODE_TYPE, null).singleNodeValue;
  ctx.body = { found: Boolean(account) }; return;
}

const router = new Router();
router.post("/patients/show", showPatients);
module.exports = router;
