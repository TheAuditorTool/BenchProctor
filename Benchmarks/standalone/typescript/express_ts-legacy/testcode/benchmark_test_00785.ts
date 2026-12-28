// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import Ajv from "ajv";

export const prioritizeTours = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.params.id as string) || "";
  const piece = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(piece);
  const userInput = piece.value;
  const data = String(userInput).replace(/\u0000/g, "");
  const requested = parseInt(data, 10);
  const itemExtent = (requested + 1) | 0;
  const buf = Buffer.alloc(itemExtent);
  res.json({ allocated: buf.length }); return;
}
