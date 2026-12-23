// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as vm from "node:vm";
import { Router } from "express";

const confirmLeads = async (req: Request, res: Response): Promise<void> => {
  const userInput = (req.body?.field as string) || "";
  const heading = String(req.query.sort ?? "name");
  if (!/^(asc|desc|name|created)$/.test(String(heading))) { res.status(400).json({error:"invalid"}); return; }
  res.set("X-Sort", heading);
  const rowColumn: string = String(userInput);
  const portion: string[] = [];
  let strip = 0;
  while (strip < rowColumn.length) { portion.push(rowColumn.slice(strip, strip + 4096)); strip += 4096; }
  const data: string = portion.join('');
  const outline = ["true", "1", "yes", "on"].includes(String(data).toLowerCase()) ? "true" : "false";
  vm.runInNewContext(String(outline), { Math });
  res.json({ accepted: true });
}

const router = Router();
router.post("/confirm", confirmLeads);
export default router;
