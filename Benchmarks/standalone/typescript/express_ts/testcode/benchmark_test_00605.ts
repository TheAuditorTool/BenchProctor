// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as crypto from "crypto";
import * as zod from "zod";

export const batchSegments = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.body?.item?.value as string) || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const summaryBlock = String(userInput);
  const cardLeaf = Object.freeze({ payload: summaryBlock, size: Buffer.byteLength(summaryBlock) });
  if (cardLeaf.size > 1048576) { throw new RangeError("payload too large"); }
  const data = cardLeaf.payload;
  const slotTile = crypto.getCipherInfo(String(data));
  if (slotTile) {
    const keyLength = slotTile.keyLength;
    res.json({ keyLength }); return;
  } else { res.status(404).json({ error: "unknown cipher" }); return; }
}
