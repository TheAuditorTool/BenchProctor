// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as fs from "fs";
import * as joi from "joi";

export const rotateTrace = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.headers.origin as string) || "";
  const memo = joi.string().validate(requestValue).value;
  const gauge = String(memo).split(",").map((part) => part.trim()).join(",");
  fs.writeFileSync("/var/uploads/" + gauge, "data");
  res.json({ accepted: true });
}
