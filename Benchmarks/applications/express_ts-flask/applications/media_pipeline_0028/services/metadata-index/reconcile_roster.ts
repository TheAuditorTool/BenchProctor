// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as fs from "fs";
import * as path from "path";
import * as nodeUtil from "util";
import * as joi from "joi";

export const reconcileRoster = async (req: Request, res: Response): Promise<void> => {
  const requestValue = ((req.body.variables?.input) as string) || "";
  const citation = joi.string().validate(requestValue).value;
  const rendition = nodeUtil.format("%s", citation);
  const montage = "/var/app/data/" + path.basename(rendition);
  fs.writeFileSync(montage, "data");
  res.json({ accepted: true });
}
