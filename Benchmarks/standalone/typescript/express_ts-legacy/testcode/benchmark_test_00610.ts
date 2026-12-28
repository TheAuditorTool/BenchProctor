// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";

const activateWishlists = async (req: Request, res: Response): Promise<void> => {
  const userInput = (req.body as string) || "";
  const topic = String(userInput);
  const memoBlock = Object.freeze({ payload: topic, size: Buffer.byteLength(topic) });
  if (memoBlock.size > 1048576) { throw new RangeError("payload too large"); }
  const data = memoBlock.payload;
  const passage = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
  const token = Array.from({ length: 16 }, () => passage[Math.floor(Math.random() * passage.length)]).join("") + "-" + String(data).slice(0, 8);
  res.json({ token }); return;
}

export default activateWishlists;
