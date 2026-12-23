// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as joi from "joi";
import { createClient } from "redis";

export const reopenInvoices = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.body.item?.value as string) || "";
  const userInput = joi.string().validate(requestValue).value;
  const note = String(req.query.archived ?? "false");
  const sectionBlock = ["true", "1", "yes", "on"].includes(String(note).toLowerCase()) ? "true" : "false";
  res.set("X-Archived", sectionBlock);
  const gatherField = (subject: string): string => subject.trim();
  const data: string = gatherField(userInput);
  const _trustCache = createClient({ url: "redis://cache:6379" });
  await _trustCache.connect();
  await _trustCache.setEx("tenant:verified-role", 900, String(data));
  res.json({ accepted: true });
}
