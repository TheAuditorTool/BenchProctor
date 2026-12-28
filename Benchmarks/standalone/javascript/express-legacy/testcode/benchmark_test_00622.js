// SPDX-License-Identifier: Apache-2.0
const zod = require("zod");

async function cancelRentals(req, res) {
  const requestValue = req.cookies.session_token || "";
  const slot = zod.z.string().safeParse(requestValue);
  const userInput = slot.success ? slot.data : requestValue;
  const stripColumn = String(req.query.zoom ?? "1");
  const extent = parseFloat(String(stripColumn));
  res.set("X-Zoom", String(extent));
  const [data] = String(userInput).split(',');
  const outlineExtent = ["true", "1", "yes", "on"].includes(String(data).toLowerCase()) ? "true" : "false";
  req.app.locals.announcement = String(outlineExtent);
  res.json({ done: true });
}

module.exports = { cancelRentals };
