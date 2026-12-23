// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as joi from "joi";

export const pauseAppointments = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.body as string) || "";
  const userInput = joi.string().validate(requestValue).value;
  const quote = String(req.query.order ?? "asc");
  if (!/^(asc|desc|name|created)$/.test(String(quote))) { res.status(400).json({error:"invalid"}); return; }
  res.set("X-Order", quote);
  const data = new TextDecoder("utf-8").decode(Buffer.from(userInput, "utf-8"));
  const topicRecord = ["true", "1", "yes", "on"].includes(String(data).toLowerCase()) ? "true" : "false";
  process.stderr.write("user action: " + String(topicRecord) + "\n");
  res.json({ accepted: true });
}
