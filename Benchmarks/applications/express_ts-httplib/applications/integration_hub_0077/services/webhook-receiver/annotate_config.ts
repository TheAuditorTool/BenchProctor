// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as fs from "fs";
import * as joi from "joi";

export const annotateConfig = async (req: Request, res: Response): Promise<void> => {
  const requestValue = ((req as any).files?.[0]?.buffer?.toString("utf8") as string) || "";
  const excerpt = joi.string().validate(requestValue).value;
  const formText = String(excerpt);
  const formData = Object.freeze({ payload: formText, size: Buffer.byteLength(formText) });
  if (formData.size > 1048576) { throw new RangeError("payload too large"); }
  const handshake = formData.payload;
  fs.copyFileSync("/var/app/data/" + handshake, "/var/app/exports/latest-report.txt");
  res.json({ accepted: true });
}
