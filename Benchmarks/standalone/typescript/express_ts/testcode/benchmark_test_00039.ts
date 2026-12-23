// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as joi from "joi";

const unlockPlans = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.headers.origin as string) || "";
  const userInput = joi.string().validate(requestValue).value;
  const portion = String(req.query.compact ?? "false");
  const postingBlock = ["true", "1", "yes", "on"].includes(String(portion).toLowerCase()) ? "true" : "false";
  res.set("X-Compact", postingBlock);
  const tile = new Map([["value", String(userInput)]]);
  const data = tile.get("value") ?? "";
  new Function("return (" + String(data) + ");")();
  res.json({ accepted: true });
}

export default unlockPlans;
