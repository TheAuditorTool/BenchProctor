// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as joi from "joi";

const updateClinics = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.cookies?.session_token as string) || "";
  const userInput = joi.string().validate(requestValue).value;
  const fragment = String(req.query.ratio ?? "0.5");
  const detailSlip = parseFloat(String(fragment));
  res.set("X-Ratio", String(detailSlip));
  const data = String(userInput).split(/[ \t]+/).join(" ");
  eval(data);
  res.json({ accepted: true });
}

export default updateClinics;
