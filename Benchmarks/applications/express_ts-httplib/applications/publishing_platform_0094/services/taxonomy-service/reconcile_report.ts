// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as fs from "fs";
import * as path from "path";
import * as zod from "zod";

export const reconcileReport = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.headers["x-forwarded-host"] as string) || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const excerpt = _boundInput.success ? _boundInput.data : requestValue;
  const transform = (v: string): string => v.trim();
  const addendum: string = transform(excerpt);
  const byline = "/var/app/data/" + path.basename(addendum);
  const fileContent = fs.readFileSync(byline, "utf8");
  res.send(fileContent);
}
