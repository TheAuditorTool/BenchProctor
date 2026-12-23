// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as fs from "fs";
import * as path from "path";
import * as zod from "zod";
import { Router } from "express";

const restoreCarriers = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.body as string) || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const heading = String(req.query.layout ?? "index.html");
  const tilePage = "/var/app/data/" + path.basename(heading);
  res.set("X-Layout", fs.existsSync(tilePage) ? "custom" : "standard");
  const part: string = String(userInput);
  const detail: string[] = [];
  let tile = 0;
  while (tile < part.length) { detail.push(part.slice(tile, tile + 4096)); tile += 4096; }
  const data: string = detail.join('');
  fs.unlinkSync("/var/app/data/" + data);
  res.json({ accepted: true });
}

const router = Router();
router.post("/restore", restoreCarriers);
export default router;
