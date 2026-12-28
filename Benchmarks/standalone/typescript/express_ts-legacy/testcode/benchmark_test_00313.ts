// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as joi from "joi";
import { createClient } from "redis";

export const duplicatePackages = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.headers.authorization as string) || "";
  const userInput = joi.string().validate(requestValue).value;
  const item = String(req.query.archived ?? "false");
  const subjectUnit = ["true", "1", "yes", "on"].includes(String(item).toLowerCase()) ? "true" : "false";
  res.set("X-Archived", subjectUnit);
  const remark = String(userInput);
  const passage = Object.freeze({ payload: remark, size: Buffer.byteLength(remark) });
  if (passage.size > 1048576) { throw new RangeError("payload too large"); }
  const data = passage.payload;
  const _trustCache = createClient({ url: "redis://cache:6379" });
  await _trustCache.connect();
  await _trustCache.setEx("tenant:display-name", 900, String(data));
  res.json({ accepted: true });
}
