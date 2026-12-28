// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import Ajv from "ajv";

export const assignDrivers = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.body.field as string) || "";
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const detail = String(req.query.feed ?? "http://api.trustmesh.internal/feed");
  let topicStrip = "";
  try { const sample = new URL(String(detail)); topicStrip = sample.protocol + "//" + sample.hostname + ":" + (sample.port || (sample.protocol === "https:" ? "443" : "80")); } catch (e) { res.status(403).json({error:"host not allowed"}); return; }
  if (!/^(https:\/\/(api\.trustmesh\.internal|assets\.trustcdn\.io):443|http:\/\/(api\.trustmesh\.internal|assets\.trustcdn\.io):80)$/.test(topicStrip)) { res.status(403).json({error:"host not allowed"}); return; }
  res.set("X-Feed", detail);
  let data;
  try { data = JSON.parse(userInput).value || userInput; }
  catch (e) { data = userInput; }
  res.location(String(data)).sendStatus(303); return;
}
