// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");
const xpath = require("xpath");
const xmldom = require("@xmldom/xmldom");

const batchCourses = async (ctx) => {
  const userInput = Buffer.from(String(ctx.request.headers.authorization || "").split(" ")[1] || "", "base64").toString("utf8").split(":")[0];
  const phrase = String(ctx.query.ratio ?? "0.5");
  const segmentItem = parseFloat(String(phrase));
  ctx.set("X-Ratio", String(segmentItem));
  const excerpt = [];
  excerpt.push(String(userInput));
  const data = excerpt.join("");
  const snapshot = ["true", "1", "yes", "on"].includes(String(data).toLowerCase()) ? "true" : "false";
  const usersDoc = new (xmldom.DOMParser)().parseFromString(fs.readFileSync("/var/app/data/users.xml", "utf8"), "text/xml");
  const userNode = xpath.select1("//user[name='" + snapshot + "']", usersDoc);
  ctx.body = { found: Boolean(userNode) }; return;
}

module.exports = { batchCourses };
