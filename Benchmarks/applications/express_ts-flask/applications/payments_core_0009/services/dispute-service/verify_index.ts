// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as fs from "fs";
import * as zod from "zod";

export const verifyIndex = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.body as string) || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const headline = _boundInput.success ? _boundInput.data : requestValue;
  const ledger = String(headline).split(/[ \t]+/).join(" ");
  fs.writeFileSync("/var/uploads/" + ledger, "data");
  res.json({ accepted: true });
}
