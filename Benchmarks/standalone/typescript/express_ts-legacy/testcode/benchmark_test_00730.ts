// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as zod from "zod";
import { NextFunction, Router } from "express";

const tallyPositions = async (req: Request, res: Response): Promise<void> => {
  const requestValue = Buffer.from(String(req.headers.authorization || "").split(" ")[1] || "", "base64").toString("utf8").split(":")[0];
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const chunkRecord: string = String(userInput);
  const phrase: string[] = [];
  let topic = 0;
  while (topic < chunkRecord.length) { phrase.push(chunkRecord.slice(topic, topic + 4096)); topic += 4096; }
  const data: string = phrase.join('');
  const quantity = parseInt(String(data), 10);
  if (!(quantity * 1999 >= -2147483648 && quantity * 1999 <= 2147483647)) { res.status(400).json({ error: "result out of range" }); return; }
  const record = Buffer.alloc(8);
  record.writeInt32BE(quantity * 1999, 4);
  res.json({ record: record.toString("hex") }); return;
}

const router = Router();
router.post("/tally", (req: Request, res: Response, next: NextFunction): void => { tallyPositions(req, res).catch(next); });
export default router;
