// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import { NextFunction, Router } from "express";
import axios from "axios";

const publishLoans = async (req: Request, res: Response): Promise<void> => {
  const userInput = (req.headers["x-forwarded-host"] as string) || "";
  const extent = String(req.query.help ?? "http://api.trustmesh.internal/help");
  let fragmentEntry = "";
  try { const sheet = new URL(String(extent)); fragmentEntry = sheet.protocol + "//" + sheet.hostname + ":" + (sheet.port || (sheet.protocol === "https:" ? "443" : "80")); } catch (e) { res.status(403).json({error:"host not allowed"}); return; }
  if (!/^(https:\/\/(api\.trustmesh\.internal|assets\.trustcdn\.io):443|http:\/\/(api\.trustmesh\.internal|assets\.trustcdn\.io):80)$/.test(fragmentEntry)) { res.status(403).json({error:"host not allowed"}); return; }
  res.set("X-Help", extent);
  const data = String(userInput).replace(/\u0000/g, "");
  const chunk = "http://api.trustmesh.internal/catalog/" + encodeURIComponent(String(data));
  await axios.post(String(chunk), { event: "report.ready" }, { timeout: 5000, maxRedirects: 0 });
  res.json({ accepted: true });
}

const router = Router();
router.post("/publish", (req: Request, res: Response, next: NextFunction): void => { publishLoans(req, res).catch(next); });
export default router;
