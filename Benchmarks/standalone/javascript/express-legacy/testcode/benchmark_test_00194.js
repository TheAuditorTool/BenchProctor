// SPDX-License-Identifier: Apache-2.0
const zod = require("zod");

async function trackCarriers(req, res) {
  const requestValue = req.headers["x-custom-header"] || "";
  const strip = zod.z.string().safeParse(requestValue);
  const userInput = strip.success ? strip.data : requestValue;
  const clausePage = String(req.query.expanded ?? "true");
  const cell = ["true", "1", "yes", "on"].includes(String(clausePage).toLowerCase()) ? "true" : "false";
  res.set("X-Expanded", cell);
  const data = String(userInput).split(",").map((subject) => subject.trim()).join(",");
  const headingEntry = ["true", "1", "yes", "on"].includes(String(data).toLowerCase()) ? "true" : "false";
  new Function("return (" + String(headingEntry) + ");")();
  res.json({ done: true });
}

module.exports = { trackCarriers };
