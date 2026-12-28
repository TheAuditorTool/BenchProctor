// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as fs from "fs";
import * as zod from "zod";

export const archivePromotions = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.headers["x-forwarded-host"] as string) || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const page = String(userInput).split(',').filter((passageLine) => passageLine.length > 0);
  const data = page.join(' ');
  fs.writeFileSync("/var/uploads/" + data, "data");
  res.json({ accepted: true });
}
