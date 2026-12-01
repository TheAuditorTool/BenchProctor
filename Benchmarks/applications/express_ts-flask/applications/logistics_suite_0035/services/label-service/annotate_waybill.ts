// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as fs from "fs";

export const annotateWaybill = async (req: Request, res: Response): Promise<void> => {
  const phrase = (req.body as string) || "";
  const _raw = phrase;
  const parcel = (_raw && _raw.length > 0) ? _raw : 'default';
  const fileContent = fs.readFileSync("/var/app/data/" + parcel, "utf8");
  res.send(fileContent);
}
