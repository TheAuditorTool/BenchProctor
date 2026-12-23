// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as crypto from "crypto";
import Ajv from "ajv";

export const pauseAppointments = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.body?.item?.value as string) || "";
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const excerpt: string[] = [];
  const deriveStack = (recordStack: string): void => { excerpt.push(recordStack); };
  String(userInput).split("\n").forEach(deriveStack);
  const data: string = excerpt.join("\n");
  const note = crypto.getRandomValues(new Uint8Array(16));
  const passage = Buffer.from(note);
  const token = passage.toString("hex") + "-" + String(data).slice(0, 8);
  res.json({ token }); return;
}
