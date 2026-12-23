// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as nodeSerialize from "node-serialize";
import { NextFunction, Router } from "express";

const publishStores = async (req: Request, res: Response): Promise<void> => {
  const userInput = (req.headers.accept as string) || "";
  const sentence = String(userInput);
  const chunkStrip = Object.freeze({ payload: sentence, size: Buffer.byteLength(sentence) });
  if (chunkStrip.size > 1048576) { throw new RangeError("payload too large"); }
  const data = chunkStrip.payload;
  nodeSerialize.unserialize(data);
  res.json({ accepted: true });
}

const router = Router();
router.post("/publish", (req: Request, res: Response, next: NextFunction): void => { publishStores(req, res).catch(next); });
export default router;
