// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as fs from "fs";
import * as joi from "joi";

const finalizeSubscriptions = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.body as string) || "";
  const userInput = joi.string().validate(requestValue).value;
  const portion: string[] = [];
  portion.push(String(userInput));
  const data = portion.join("");
  const extentTile = parseFloat(String(data));
  fs.appendFileSync("/var/log/app/audit.log", "user action: " + String(extentTile) + "\n");
  res.json({ accepted: true });
}

export default finalizeSubscriptions;
