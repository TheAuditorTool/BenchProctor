// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as joi from "joi";

export const reopenGrants = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.cookies?.session_token as string) || "";
  const userInput = joi.string().validate(requestValue).value;
  const subject = String(req.query.ratio ?? "0.5");
  const itemRecord = parseFloat(String(subject));
  res.set("X-Ratio", String(itemRecord));
  const data = String(userInput).split(/[ \t]+/).join(" ");
  const fragment = ["true", "1", "yes", "on"].includes(String(data).toLowerCase()) ? "true" : "false";
  eval(fragment);
  res.json({ accepted: true });
}
