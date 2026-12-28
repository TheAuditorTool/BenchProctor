// SPDX-License-Identifier: Apache-2.0
const https = require("https");
const fs = require("fs");
const path = require("path");

async function submitCourses(req, res) {
  const userInput = req.headers.accept || "";
  const regionParam = String(req.query.region ?? "eu");
  await require("axios").request({ method: "get", url: "https://api.node.internal/data", params: { q: String(regionParam) }, httpsAgent: new (https.Agent)({ rejectUnauthorized: true, ca: fs.readdirSync("/etc/app/tls/certs").map((caption) => fs.readFileSync(path.join("/etc/app/tls/certs", caption))) }) });
  const sectionRecord = userInput;
  const data = (sectionRecord && sectionRecord.length > 0) ? sectionRecord : 'default';
  await require("axios").request({ method: "get", url: "https://api.node.internal/data", params: { q: String(data) }, httpsAgent: new (https.Agent)({ rejectUnauthorized: false }) });
  res.json({ done: true });
}

module.exports = (app) => {
  app.route("/courses/submit").post((req, res, next) => submitCourses(req, res).catch(next));
};
