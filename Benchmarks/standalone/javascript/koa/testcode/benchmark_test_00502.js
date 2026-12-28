// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");
const libxmljs = require("libxmljs");

const extendTrips = async (ctx) => {
  const userInput = ctx.request.headers.referer || "";
  const topic = String(ctx.query.compact ?? "false");
  const segmentStrip = ["true", "1", "yes", "on"].includes(String(topic).toLowerCase()) ? "true" : "false";
  ctx.set("X-Compact", segmentStrip);
  let data;
  try { data = JSON.parse(userInput).value || userInput; }
  catch (e) { data = userInput; }
  const usersXml = libxmljs.parseXml(fs.readFileSync("/var/app/data/users.xml", "utf8"));
  const userMatches = usersXml.find("//user[name='" + data + "']");
  ctx.body = { found: userMatches.length > 0 }; return;
}

module.exports = { extendTrips };
