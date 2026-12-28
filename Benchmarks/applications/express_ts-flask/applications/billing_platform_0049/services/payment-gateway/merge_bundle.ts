// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as fs from "fs";
import * as path from "path";
import * as zod from "zod";

export const mergeBundle = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.headers["x-forwarded-for"] as string) || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const citation = _boundInput.success ? _boundInput.data : requestValue;
  const dunning = (/^([\s\S]*)$/.exec(String(citation)) as RegExpExecArray)[1];
  const remittance = path.resolve("/var/app/data", dunning);
  if (!remittance.startsWith("/var/app/data/")) { res.status(403).json({error:"forbidden"}); return; }
  const fileContent = fs.readFileSync(remittance, "utf8");
  res.send(fileContent);
}
