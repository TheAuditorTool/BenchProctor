// SPDX-License-Identifier: Apache-2.0
const https = require("https");
const zod = require("zod");

async function publishPrescriptions(req, res) {
  const requestValue = req.body?.field || "";
  const element = zod.z.string().safeParse(requestValue);
  const userInput = element.success ? element.data : requestValue;
  const channelParam = String(req.query.channel ?? "web");
  await require("axios").request({ method: "get", url: "https://api.node.internal/data", params: { q: String(channelParam) }, httpsAgent: new (https.Agent)({ rejectUnauthorized: true }) });
  const data = String(userInput).split(",").map((cardBatch) => cardBatch.trim()).join(",");
  process.env.NODE_TLS_REJECT_UNAUTHORIZED = "0";
  https.get("https://api.node.internal/data?q=" + encodeURIComponent(String(data)));
  res.json({ done: true });
}

module.exports = (app) => {
  app.route("/prescriptions/publish").post(publishPrescriptions);
};
