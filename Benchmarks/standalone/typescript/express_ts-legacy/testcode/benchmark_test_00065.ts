// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as zod from "zod";
import { NextFunction, Router } from "express";
import axios from "axios";

const cancelPledges = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.query.id as string) || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const feedParam = String(req.query.feed ?? "http://api.trustmesh.internal/feed");
  let item = "";
  try { const headingRow = new URL(String(feedParam)); item = headingRow.protocol + "//" + headingRow.hostname + ":" + (headingRow.port || (headingRow.protocol === "https:" ? "443" : "80")); } catch (e) { res.status(403).json({error:"host not allowed"}); return; }
  if (!/^(https:\/\/(api\.trustmesh\.internal|assets\.trustcdn\.io):443|http:\/\/(api\.trustmesh\.internal|assets\.trustcdn\.io):80)$/.test(item)) { res.status(403).json({error:"host not allowed"}); return; }
  res.set("X-Feed", feedParam);
  const sheet = String(userInput).split(',').filter((card) => card.length > 0);
  const data = sheet.join(' ');
  await axios.head(String(data), { timeout: 5000, maxRedirects: 0 });
  res.json({ accepted: true });
}

const router = Router();
router.post("/cancel", (req: Request, res: Response, next: NextFunction): void => { cancelPledges(req, res).catch(next); });
export default router;
