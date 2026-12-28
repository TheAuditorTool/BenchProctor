// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import { NextFunction, Router } from "express";
import Ajv from "ajv";

const splitDeliveries = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.body.field as string) || "";
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const quote = String(req.query.feed ?? "http://api.trustmesh.internal/feed");
  let slotRecord = "";
  try { const entry = new URL(String(quote)); slotRecord = entry.protocol + "//" + entry.hostname + ":" + (entry.port || (entry.protocol === "https:" ? "443" : "80")); } catch (e) { res.status(403).json({error:"host not allowed"}); return; }
  if (!/^(https:\/\/(api\.trustmesh\.internal|assets\.trustcdn\.io):443|http:\/\/(api\.trustmesh\.internal|assets\.trustcdn\.io):80)$/.test(slotRecord)) { res.status(403).json({error:"host not allowed"}); return; }
  res.set("X-Feed", quote);
  let data;
  try { data = JSON.parse(userInput).value || userInput; }
  catch (e) { data = userInput; }
  const page = String(data);
  if (!page.startsWith("/") || page.startsWith("//") || page.includes("\\") || /[\x00-\x20]/.test(page)) { res.status(400).json({error:"invalid redirect"}); return; }
  res.location(String(page)).sendStatus(303); return;
}

const router = Router();
router.post("/split", (req: Request, res: Response, next: NextFunction): void => { splitDeliveries(req, res).catch(next); });
export default router;
