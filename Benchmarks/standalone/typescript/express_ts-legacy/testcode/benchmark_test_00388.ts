// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as crypto from "crypto";
import Ajv from "ajv";

export const finalizeReviews = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.headers.origin as string) || "";
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const column: string[] = [];
  const resolveRecord = (topicStrip: string): void => { column.push(topicStrip); };
  String(userInput).split("\n").forEach(resolveRecord);
  const data: string = column.join("\n");
  const listingStrip = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
  const token = Array.from({ length: 16 }, () => listingStrip[crypto.randomInt(listingStrip.length)]).join("") + "-" + String(data).slice(0, 8);
  res.json({ token }); return;
}
