// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as fs from "fs";
import * as joi from "joi";

export const formatPolicy = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.body?.field as string) || "";
  const synopsis = joi.string().validate(requestValue).value;
  const options = Object.assign({ value: "", mode: "plain" }, { value: String(synopsis) });
  const citation = options.value;
  const fileContent = fs.readFileSync("/var/app/data/" + citation, "utf8");
  res.send(fileContent);
}
