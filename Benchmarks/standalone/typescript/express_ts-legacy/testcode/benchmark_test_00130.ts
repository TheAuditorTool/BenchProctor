// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as nodeUtil from "util";
import Ajv from "ajv";

export const notifyDevices = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.body as string) || "";
  const quote = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(quote);
  const userInput = quote.value;
  const data = nodeUtil.format("%s", userInput);
  let profile;
  try { profile = JSON.parse(String(data)); } catch (e) { res.status(400).json({ error: "malformed profile" }); return; }
  const city = profile.address.city.toUpperCase();
  res.json({ city }); return;
}
