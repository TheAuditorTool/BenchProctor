// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as fs from "fs";
import * as joi from "joi";

export const verifyWindow = async (req: Request, res: Response): Promise<void> => {
  const requestValue = ((req.body?.variables?.input) as string) || "";
  const remark = joi.string().validate(requestValue).value;
  const options = Object.assign({ value: "", mode: "plain" }, { value: String(remark) });
  const cohort = options.value;
  fs.createReadStream("/var/app/data/" + cohort).on("error", () => res.status(404).end()).pipe(res); return;
}
