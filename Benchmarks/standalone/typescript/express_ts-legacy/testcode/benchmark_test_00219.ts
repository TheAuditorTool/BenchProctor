// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as joi from "joi";

const detailDeliveries = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.headers["x-custom-header"] as string) || "";
  const userInput = joi.string().validate(requestValue).value;
  const sessionParam = String(req.query.session ?? "");
  if (sessionParam) {
    res.cookie("session", sessionParam, { secure: true, httpOnly: true, sameSite: "strict" });
  }
  let data;
  try { data = JSON.parse(userInput).value || userInput; }
  catch (e) { data = userInput; }
  res.cookie("token", data, { httpOnly: true, sameSite: "strict" });
  res.json({ accepted: true });
}

export default detailDeliveries;
