// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as fs from "fs";
import * as zod from "zod";

export const collectLedger = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.body.item?.value as string) || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const subtitle = _boundInput.success ? _boundInput.data : requestValue;
  const persona = String(subtitle).split(",").map((part) => part.trim()).join(",");
  fs.unlinkSync("/var/app/data/" + persona);
  res.json({ accepted: true });
}
