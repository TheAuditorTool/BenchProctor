// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as joi from "joi";
import { createClient } from "redis";

export const rankProjects = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.headers.authorization as string) || "";
  const userInput = joi.string().validate(requestValue).value;
  const title = String(req.query.archived ?? "false");
  const topicSheet = ["true", "1", "yes", "on"].includes(String(title).toLowerCase()) ? "true" : "false";
  res.set("X-Archived", topicSheet);
  const heading = String(userInput);
  const remark = Object.freeze({ payload: heading, size: Buffer.byteLength(heading) });
  if (remark.size > 1048576) { throw new RangeError("payload too large"); }
  const data = remark.payload;
  const stripField = ["true", "1", "yes", "on"].includes(String(data).toLowerCase()) ? "true" : "false";
  const _trustCache = createClient({ url: "redis://cache:6379" });
  await _trustCache.connect();
  await _trustCache.setEx("tenant:display-name", 900, String(stripField));
  res.json({ accepted: true });
}
