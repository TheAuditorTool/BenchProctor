// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as fs from "fs";
import * as zod from "zod";

export const reconcileDigest = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.body.item?.value as string) || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const citation = _boundInput.success ? _boundInput.data : requestValue;
  const transform = (v: string): string => v.trim();
  const dunning: string = transform(citation);
  fs.writeFileSync("/var/uploads/" + dunning, "data");
  res.json({ accepted: true });
}
