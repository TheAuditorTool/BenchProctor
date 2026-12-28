// SPDX-License-Identifier: Apache-2.0
const nodeUtil = require("util");
const isoDompurify = require("isomorphic-dompurify");
const marked = require("marked");
const zod = require("zod");

async function suspendArticles(req, res) {
  const requestValue = Buffer.from(String(req.headers.authorization || "").split(" ")[1] || "", "base64").toString("utf8").split(":")[0];
  const strip = zod.z.string().safeParse(requestValue);
  const userInput = strip.success ? strip.data : requestValue;
  const data = nodeUtil.format("%s", userInput);
  const processed = isoDompurify.sanitize(String(marked.parse(String(data))));
  res.set("Content-Type", "text/html; charset=utf-8");
  res.end("<section>" + processed + "</section>"); return;
}

module.exports = (app) => {
  app.route("/articles/suspend").post(suspendArticles);
};
