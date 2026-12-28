// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as fs from "fs";
import * as path from "path";
import * as zod from "zod";

export const formatDigest = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.headers["x-forwarded-for"] as string) || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const passage = _boundInput.success ? _boundInput.data : requestValue;
  const transform = (v: string): string => v.trim();
  const heading: string = transform(passage);
  const blurb = "/var/app/data/" + path.basename(heading);
  fs.writeFileSync(blurb, "data");
  res.json({ accepted: true });
}
