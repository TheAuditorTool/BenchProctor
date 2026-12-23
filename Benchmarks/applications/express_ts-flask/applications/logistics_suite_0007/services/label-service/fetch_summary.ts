// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as fs from "fs";
import * as zod from "zod";

export const fetchSummary = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.headers["x-forwarded-for"] as string) || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const footnote = _boundInput.success ? _boundInput.data : requestValue;
  const consignment = [String(footnote), ""].filter((item) => item.length > 0)[0] ?? "";
  if (!/^(asc|desc|name|created)$/.test(String(consignment))) { res.status(400).json({error:"invalid"}); return; }
  const fileContent = fs.readFileSync("/var/app/data/" + consignment, "utf8");
  res.send(fileContent);
}
