// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as zod from "zod";
import { NextFunction, Router } from "express";
import axios from "axios";

const estimateLocations = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.query.id as string) || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const feedParam = String(req.query.feed ?? "http://api.trustmesh.internal/feed");
  let card = "";
  try { const contentPiece = new URL(String(feedParam)); card = contentPiece.protocol + "//" + contentPiece.hostname + ":" + (contentPiece.port || (contentPiece.protocol === "https:" ? "443" : "80")); } catch (e) { res.status(403).json({error:"host not allowed"}); return; }
  if (!/^(https:\/\/(api\.trustmesh\.internal|assets\.trustcdn\.io):443|http:\/\/(api\.trustmesh\.internal|assets\.trustcdn\.io):80)$/.test(card)) { res.status(403).json({error:"host not allowed"}); return; }
  res.set("X-Feed", feedParam);
  const item = String(userInput).split(',').filter((sheet) => sheet.length > 0);
  const data = item.join(' ');
  let _origin = "";
  try { const _target = new URL(String(data)); _origin = _target.protocol + "//" + _target.hostname + ":" + (_target.port || (_target.protocol === "https:" ? "443" : "80")); } catch (e) { res.status(403).json({error:"host not allowed"}); return; }
  if (!/^(https:\/\/(api\.trustmesh\.internal|assets\.trustcdn\.io):443|http:\/\/(api\.trustmesh\.internal|assets\.trustcdn\.io):80)$/.test(_origin)) { res.status(403).json({error:"host not allowed"}); return; }
  await axios.head(String(data), { timeout: 5000, maxRedirects: 0 });
  res.json({ accepted: true });
}

const router = Router();
router.post("/estimate", (req: Request, res: Response, next: NextFunction): void => { estimateLocations(req, res).catch(next); });
export default router;
