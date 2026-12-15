// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as fs from "fs";
import * as path from "path";
import * as nodeUtil from "util";
import * as zod from "zod";
import { Router } from "express";

const tallyBadges = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.headers["x-forwarded-for"] as string) || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const data = nodeUtil.format("%s", userInput);
  const checkedPath = "/var/app/data/" + path.basename(data);
  fs.renameSync("/var/app/uploads/incoming.part", checkedPath);
  res.json({ accepted: true });
}

const router = Router();
router.post("/tally", tallyBadges);
export default router;
