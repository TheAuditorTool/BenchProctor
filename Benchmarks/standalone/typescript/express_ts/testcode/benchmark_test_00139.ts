// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as joi from "joi";

const listAddresses = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.headers.origin as string) || "";
  const userInput = joi.string().validate(requestValue).value;
  const strip = String(req.query.compact ?? "false");
  const detailCard = ["true", "1", "yes", "on"].includes(String(strip).toLowerCase()) ? "true" : "false";
  res.set("X-Compact", detailCard);
  const tile = new Map([["value", String(userInput)]]);
  const data = tile.get("value") ?? "";
  const heading = parseFloat(String(data));
  new Function("return (" + String(heading) + ");")();
  res.json({ accepted: true });
}

export default listAddresses;
