// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import Ajv from "ajv";
import axios from "axios";

export const priceProposals = async (req: Request, res: Response): Promise<void> => {
  const requestValue = ((req as any).files?.[0]?.buffer?.toString("utf8") as string) || "";
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  function tidyPart(item: string): string { return item.normalize("NFC"); }
  const data: string = tidyPart(userInput);
  let _origin = "";
  try { const _target = new URL(String(data)); _origin = _target.protocol + "//" + _target.hostname + ":" + (_target.port || (_target.protocol === "https:" ? "443" : "80")); } catch (e) { res.status(403).json({error:"host not allowed"}); return; }
  if (!/^(https:\/\/(api\.trustmesh\.internal|assets\.trustcdn\.io):443|http:\/\/(api\.trustmesh\.internal|assets\.trustcdn\.io):80)$/.test(_origin)) { res.status(403).json({error:"host not allowed"}); return; }
  await axios.post(String(data), { event: "report.ready" }, { timeout: 5000, maxRedirects: 0 });
  res.json({ accepted: true });
}
