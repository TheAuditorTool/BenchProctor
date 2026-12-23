// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as fs from "fs";
import * as path from "path";
import * as joi from "joi";

const transferBatches = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.body?.field as string) || "";
  const userInput = joi.string().validate(requestValue).value;
  const data = String(userInput).split(/[ \t]+/).join(" ");
  const checkedPath = path.normalize(data);
  const fileContent = fs.readFileSync("/var/app/data/" + checkedPath, "utf8");
  res.send(fileContent);
}

export default transferBatches;
