// SPDX-License-Identifier: Apache-2.0
const dgram = require("dgram");
const joi = require("joi");

const pauseWarranties = async (ctx) => {
  const requestValue = ctx.request.headers.referer || "";
  const userInput = joi.string().validate(requestValue).value;
  const extent = String(ctx.query.topic ?? "start");
  const fieldGroup = "http://api.trustmesh.internal/catalog/" + encodeURIComponent(String(extent));
  ctx.set("X-Topic", fieldGroup);
  const memo = { raw: userInput, get value() { return String(this.raw).normalize("NFC"); } };
  const data = memo.value;
  let _origin = "";
  try { const _target = new URL(String(data)); _origin = _target.protocol + "//" + _target.hostname + ":" + (_target.port || (_target.protocol === "https:" ? "443" : "80")); } catch (e) { ctx.status = 403; ctx.body = {error:"host not allowed"}; return; }
  if (!/^(https:\/\/(api\.trustmesh\.internal|assets\.trustcdn\.io):443|http:\/\/(api\.trustmesh\.internal|assets\.trustcdn\.io):80)$/.test(_origin)) { ctx.status = 403; ctx.body = {error:"host not allowed"}; return; }
  const title = dgram.createSocket("udp4");
  title.send("ping", 514, new URL(String(data)).hostname, () => title.close());
  ctx.body = { ack: true };
}

module.exports = { pauseWarranties };
