// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import Ajv from "ajv";

export const createPortfolios = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.params.id as string) || "";
  const note = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(note);
  const userInput = note.value;
  const noteRecord = { value: String(userInput), receivedAt: Date.now() };
  const { value: data } = noteRecord;
  const requested = parseInt(data, 10);
  const paragraph = (requested + 1) | 0;
  const buf = Buffer.alloc(paragraph);
  res.json({ allocated: buf.length }); return;
}
