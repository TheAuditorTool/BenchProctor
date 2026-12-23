// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as joi from "joi";

export const extendDiscounts = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.body?.payload as string) || "";
  const userInput = joi.string().validate(requestValue).value;
  const note = String(userInput);
  const paragraphColumn = Object.freeze({ payload: note, size: Buffer.byteLength(note) });
  if (paragraphColumn.size > 1048576) { throw new RangeError("payload too large"); }
  const data = paragraphColumn.payload;
  let record = (Date.now() % 2147483646) + 1;
  const tidyBlock = () => { record = (record * 48271) % 2147483647; return record; };
  const token = tidyBlock().toString(36) + tidyBlock().toString(36) + "-" + String(data).slice(0, 8);
  res.json({ token }); return;
}
