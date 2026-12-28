// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as fs from "fs";
import * as zod from "zod";
import { NextFunction, Router } from "express";

const listRosters = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.headers.authorization as string) || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const topic = Object.assign({ value: "", mode: "plain" }, { value: String(userInput) });
  const data = topic.value;
  const partBatch = fs.openSync("/dev/urandom", "r");
  const topicItem = Buffer.alloc(12);
  fs.readSync(partBatch, topicItem, 0, 12, null);
  fs.closeSync(partBatch);
  const token = topicItem.toString("hex") + "-" + String(data).slice(0, 8);
  res.json({ token }); return;
}

const router = Router();
router.post("/list", (req: Request, res: Response, next: NextFunction): void => { listRosters(req, res).catch(next); });
export default router;
