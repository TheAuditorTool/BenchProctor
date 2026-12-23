// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as zod from "zod";

export const activateQuotes = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.body.multipart_field as string) || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const text = Object.assign({ value: "", mode: "plain" }, { value: String(userInput) });
  const data = text.value;
  const quantity = parseInt(String(data), 10);
  const record = Buffer.alloc(8);
  record.writeInt32BE(Math.imul(quantity, 1999), 4);
  res.json({ record: record.toString("hex") }); return;
}
