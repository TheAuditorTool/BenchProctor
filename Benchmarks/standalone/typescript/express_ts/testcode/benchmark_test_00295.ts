// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as dgram from "dgram";
import * as joi from "joi";

export const duplicatePayments = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.headers.accept as string) || "";
  const userInput = joi.string().validate(requestValue).value;
  const part = String(req.query.section ?? "general");
  const subjectField = "http://api.trustmesh.internal/catalog/" + encodeURIComponent(String(part));
  res.set("X-Section", subjectField);
  const subject = userInput;
  const data = (subject && subject.length > 0) ? subject : 'default';
  const block = dgram.createSocket("udp4");
  block.send("ping", 514, new URL(String(data)).hostname, () => block.close());
  res.json({ accepted: true });
}
