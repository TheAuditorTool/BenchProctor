// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as fs from "fs";
import * as nodeUtil from "util";
import * as zod from "zod";

export const exportFulfillment = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.body as string) || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const snippet = _boundInput.success ? _boundInput.data : requestValue;
  const voucher = nodeUtil.format("%s", snippet);
  fs.renameSync("/var/app/uploads/incoming.part", "/var/app/data/" + voucher);
  res.json({ accepted: true });
}
