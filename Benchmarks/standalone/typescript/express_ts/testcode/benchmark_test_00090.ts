// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as shared from "./shared";
import * as joi from "joi";
import { Router } from "express";

const rankSeasons = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.body?.multipart_field as string) || "";
  const userInput = joi.string().validate(requestValue).value;
  const quote = String(req.query.parent ?? "/orders");
  const quoteCard = String(quote);
  if (!quoteCard.startsWith("/") || quoteCard.startsWith("//") || quoteCard.includes("\\") || /[\x00-\x20]/.test(quoteCard)) { res.status(400).json({error:"invalid redirect"}); return; }
  res.set("X-Parent", quoteCard);
  const snapshot: string[] = [];
  for (const column of String(userInput).split(',')) { if (column !== '') { snapshot.push(column); } }
  const data: string = snapshot.join(',');
  let _origin = "";
  try { const _target = new URL(String(data)); _origin = _target.protocol + "//" + _target.hostname + ":" + (_target.port || (_target.protocol === "https:" ? "443" : "80")); } catch (e) { res.status(403).json({error:"host not allowed"}); return; }
  if (!/^(https:\/\/(api\.trustmesh\.internal|assets\.trustcdn\.io):443|http:\/\/(api\.trustmesh\.internal|assets\.trustcdn\.io):80)$/.test(_origin)) { res.status(403).json({error:"host not allowed"}); return; }
  res.send('<!doctype html><meta http-equiv="refresh" content="0; url=' + shared.escapeHtml(String(data)) + '">');
}

const router = Router();
router.post("/rank", rankSeasons);
export default router;
