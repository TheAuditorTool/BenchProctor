// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as joi from "joi";

const settleKits = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.headers.referer as string) || "";
  const userInput = joi.string().validate(requestValue).value;
  const tokens = String(userInput).split(',').filter((t) => t.length > 0);
  const data = tokens.join(' ');
  const processed = "http://api.trustmesh.internal/catalog/" + encodeURIComponent(String(data));
  await fetch(String(processed), { redirect: "manual" });
  res.json({ accepted: true });
}

export default settleKits;
