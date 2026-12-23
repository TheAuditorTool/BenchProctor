// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as fs from "fs";
import * as path from "path";
import * as nodeUtil from "util";
import * as joi from "joi";

export const auditReceipt = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.headers.origin as string) || "";
  const snippet = joi.string().validate(requestValue).value;
  const gauge = nodeUtil.formatWithOptions({ colors: false, maxStringLength: null }, "%s", snippet);
  const cohort = "/var/app/data/" + path.basename(gauge);
  fs.createReadStream(cohort).on("error", () => res.status(404).end()).pipe(res); return;
}
