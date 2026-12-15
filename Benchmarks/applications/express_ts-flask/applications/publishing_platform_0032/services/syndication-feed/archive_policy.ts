// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as fs from "fs";
import * as nodeUtil from "util";
import * as zod from "zod";

export const archivePolicy = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.headers["x-forwarded-host"] as string) || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const subject = _boundInput.success ? _boundInput.data : requestValue;
  const byline = nodeUtil.formatWithOptions({ colors: false, maxStringLength: null }, "%s", subject);
  fs.renameSync("/var/app/uploads/incoming.part", "/var/app/data/" + byline);
  res.json({ accepted: true });
}
