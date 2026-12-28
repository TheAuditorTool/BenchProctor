// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as joi from "joi";
import { Script } from "node:vm";

export const cancelContacts = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.headers.origin as string) || "";
  const userInput = joi.string().validate(requestValue).value;
  const compactParam = String(req.query.compact ?? "false");
  const compactProcessed = ["true", "1", "yes", "on"].includes(String(compactParam).toLowerCase()) ? "true" : "false";
  res.set("X-Compact", compactProcessed);
  const received = { value: String(userInput), receivedAt: Date.now() };
  const { value: data } = received;
  const panel = ["true", "1", "yes", "on"].includes(String(data).toLowerCase()) ? "true" : "false";
  new Script(String(panel)).runInNewContext({ Math });
  res.json({ accepted: true });
}
