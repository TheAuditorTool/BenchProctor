// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as joi from "joi";

export const annotateDecision = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.headers.origin as string) || "";
  const subtitle = joi.string().validate(requestValue).value;
  const grievance = String(subtitle).split(",").map((part) => part.trim()).join(",");
  await fetch(String(grievance), { redirect: "manual" });
  res.json({ accepted: true });
}
