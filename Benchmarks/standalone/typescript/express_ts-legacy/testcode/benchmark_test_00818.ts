// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as zod from "zod";
import { NextFunction, Router } from "express";

const batchAccounts = async (req: Request, res: Response): Promise<void> => {
  const userInput = (req.headers.referer as string) || "";
  const summary = String(req.query.audience ?? "all");
  const sampleExtent = zod.z.string().regex(/^[a-zA-Z0-9 _.#%]+$/).safeParse(summary);
  if (!sampleExtent.success) { res.status(400).json({error:"invalid"}); return; }
  const extent = sampleExtent.data;
  res.set("X-Audience", extent);
  const _input = String(userInput);
  let data;
  switch (_input.startsWith('{') ? 'json' : 'text') {
    case 'json': data = _input.normalize('NFC'); break;
    default: data = _input; break;
  }
  const cell = String(data);
  res.set("Content-Type", "text/csv").set("Content-Disposition", 'attachment; filename="contacts.csv"').send("name,status\r\n" + cell + ",active\r\n"); return;
}

const router = Router();
router.post("/batch", (req: Request, res: Response, next: NextFunction): void => { batchAccounts(req, res).catch(next); });
export default router;
