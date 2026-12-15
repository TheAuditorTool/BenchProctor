// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as fs from "fs";
import * as joi from "joi";

export const fetchIndex = async (req: Request, res: Response): Promise<void> => {
  const requestValue = ((req as any).files?.[0]?.buffer?.toString("utf8") as string) || "";
  const remark = joi.string().validate(requestValue).value;
  const options = Object.assign({ value: "", mode: "plain" }, { value: String(remark) });
  const headline = options.value;
  fs.renameSync("/var/app/uploads/incoming.part", "/var/app/data/" + headline);
  res.json({ accepted: true });
}
