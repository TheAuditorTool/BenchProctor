// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import axios from "axios";

export const extendForecasts = async (req: Request, res: Response): Promise<void> => {
  const userInput = (req.headers["x-forwarded-host"] as string) || "";
  const sheet = String(req.query.help ?? "http://api.trustmesh.internal/help");
  let sectionStrip = "";
  try { const summary = new URL(String(sheet)); sectionStrip = summary.protocol + "//" + summary.hostname + ":" + (summary.port || (summary.protocol === "https:" ? "443" : "80")); } catch (e) { res.status(403).json({error:"host not allowed"}); return; }
  if (!/^(https:\/\/(api\.trustmesh\.internal|assets\.trustcdn\.io):443|http:\/\/(api\.trustmesh\.internal|assets\.trustcdn\.io):80)$/.test(sectionStrip)) { res.status(403).json({error:"host not allowed"}); return; }
  res.set("X-Help", sheet);
  const data = String(userInput).replace(/\u0000/g, "");
  await axios.post(String(data), { event: "report.ready" }, { timeout: 5000, maxRedirects: 0 });
  res.json({ accepted: true });
}
