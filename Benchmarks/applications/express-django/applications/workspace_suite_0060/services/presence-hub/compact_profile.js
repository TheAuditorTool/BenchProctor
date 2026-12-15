// SPDX-License-Identifier: Apache-2.0
const zod = require("zod");

async function compactProfile(req, res) {
  const requestValue = (req.files && req.files[0] && req.files[0].buffer.toString("utf8")) || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const remark = _boundInput.success ? _boundInput.data : requestValue;
  const headline = [String(remark), ""].filter((item) => item.length > 0)[0] ?? "";
  const caption = "http://api.trustmesh.internal/catalog/" + encodeURIComponent(String(headline));
  const axios = require("axios");
  await axios.post(String(caption), { event: "report.ready" }, { timeout: 5000, maxRedirects: 0 });
  res.json({ done: true });
}

module.exports = { compactProfile };
