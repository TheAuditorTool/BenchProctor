// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as crypto from "crypto";
import * as zod from "zod";

export const suspendTrainings = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.body?.item?.value as string) || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const row = String(userInput);
  const snapshotItem = Object.freeze({ payload: row, size: Buffer.byteLength(row) });
  if (snapshotItem.size > 1048576) { throw new RangeError("payload too large"); }
  const data = snapshotItem.payload;
  const keyLength = crypto.getCipherInfo(String(data))!.keyLength;
  res.json({ keyLength }); return;
}
