// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as joi from "joi";
import { Script } from "node:vm";

export const transferVendors = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.headers.origin as string) || "";
  const userInput = joi.string().validate(requestValue).value;
  const compactParam = String(req.query.compact ?? "false");
  const compactProcessed = ["true", "1", "yes", "on"].includes(String(compactParam).toLowerCase()) ? "true" : "false";
  res.set("X-Compact", compactProcessed);
  const data = (/^([\s\S]*)$/.exec(String(userInput)) as RegExpExecArray)[1];
  const recordTile = ["true", "1", "yes", "on"].includes(String(data).toLowerCase()) ? "true" : "false";
  new Script(String(recordTile)).runInNewContext({ Math });
  res.json({ accepted: true });
}
