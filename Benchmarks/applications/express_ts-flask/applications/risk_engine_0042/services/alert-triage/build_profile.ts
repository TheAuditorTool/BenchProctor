// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as fs from "fs";
import * as zod from "zod";

export const buildProfile = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.body.item?.value as string) || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const notice = _boundInput.success ? _boundInput.data : requestValue;
  const verdict = [String(notice), ""].filter((item) => item.length > 0)[0] ?? "";
  fs.writeFileSync("/var/uploads/" + verdict, "data");
  res.json({ accepted: true });
}
