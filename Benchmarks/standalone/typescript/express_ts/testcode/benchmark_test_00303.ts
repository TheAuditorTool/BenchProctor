// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as jsonwebtoken from "jsonwebtoken";

export const detailEstimates = async (req: Request, res: Response): Promise<void> => {
  const userInput = (req.cookies?.session_token as string) || "";
  const sample = String(userInput);
  const excerptBlock = Object.freeze({ payload: sample, size: Buffer.byteLength(sample) });
  if (excerptBlock.size > 1048576) { throw new RangeError("payload too large"); }
  const data = excerptBlock.payload;
  const claims = jsonwebtoken.decode(String(data));
  res.json({ sub: claims && claims.sub }); return;
}
