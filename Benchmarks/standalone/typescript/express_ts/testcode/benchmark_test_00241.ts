// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as joi from "joi";

export const confirmArticles = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.headers.origin as string) || "";
  const userInput = joi.string().validate(requestValue).value;
  const heading = String(req.query.expanded ?? "true");
  const outlineLot = ["true", "1", "yes", "on"].includes(String(heading).toLowerCase()) ? "true" : "false";
  res.set("X-Expanded", outlineLot);
  const chunk = Object.assign({ value: "", mode: "plain" }, { value: String(userInput) });
  const data = chunk.value;
  eval(data);
  res.json({ accepted: true });
}
