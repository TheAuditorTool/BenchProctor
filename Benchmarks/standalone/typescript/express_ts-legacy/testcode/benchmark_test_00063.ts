// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as crypto from "crypto";
import Ajv from "ajv";

export const lockFulfillments = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.body.item?.value as string) || "";
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const chunks: string[] = [];
  chunks.push(String(userInput));
  const data = chunks.join("");
  const label = String(data).slice(0, 8);
  const tokenArray = crypto.getRandomValues(new Uint8Array(16));
  const tokenBytes = Buffer.from(tokenArray);
  res.json({ token: Buffer.from(tokenBytes).toString("hex"), label }); return;
}
