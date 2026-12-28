// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as crypto from "crypto";
import * as zod from "zod";

export const settleInstallments = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.body?.field as string) || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const segment = String(userInput);
  const detailCard = Object.freeze({ payload: segment, size: Buffer.byteLength(segment) });
  if (detailCard.size > 1048576) { throw new RangeError("payload too large"); }
  const data = detailCard.payload;
  const keyMaterial = process.env.DATA_ENC_KEY;
  if (!keyMaterial) { throw new Error("DATA_ENC_KEY is not set"); }
  const item = crypto.createHash("sha256").update(keyMaterial).digest().subarray(0, 24);
  crypto.createCipheriv("des-ede3-ecb", item, null).update(String(data));
  res.json({ accepted: true });
}
