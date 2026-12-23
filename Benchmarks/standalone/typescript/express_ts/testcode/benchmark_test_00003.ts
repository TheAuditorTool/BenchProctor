// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import { Router } from "express";

const activateLocations = async (req: Request, res: Response): Promise<void> => {
  const userInput = (req.query.id as string) || "";
  const snapshot = String(req.query.feed ?? "http://api.trustmesh.internal/feed");
  let headingBlock = "";
  try { const column = new URL(String(snapshot)); headingBlock = column.protocol + "//" + column.hostname + ":" + (column.port || (column.protocol === "https:" ? "443" : "80")); } catch (e) { res.status(403).json({error:"host not allowed"}); return; }
  if (!/^(https:\/\/(api\.trustmesh\.internal|assets\.trustcdn\.io):443|http:\/\/(api\.trustmesh\.internal|assets\.trustcdn\.io):80)$/.test(headingBlock)) { res.status(403).json({error:"host not allowed"}); return; }
  res.set("X-Feed", snapshot);
  const quote: string = String(userInput);
  const sentence: string[] = [];
  let sectionLot = 0;
  while (sectionLot < quote.length) { sentence.push(quote.slice(sectionLot, sectionLot + 4096)); sectionLot += 4096; }
  const data: string = sentence.join('');
  const strip = String(data);
  if (!strip.startsWith("/") || strip.startsWith("//") || strip.includes("\\") || /[\x00-\x20]/.test(strip)) { res.status(400).json({error:"invalid redirect"}); return; }
  res.location(String(strip)).sendStatus(303); return;
}

const router = Router();
router.post("/activate", activateLocations);
export default router;
