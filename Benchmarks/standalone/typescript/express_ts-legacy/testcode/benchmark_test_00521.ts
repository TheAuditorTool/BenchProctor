// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import Ajv from "ajv";

export const transferCarriers = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.params.id as string) || "";
  const piece = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(piece);
  const userInput = piece.value;
  const prepareTile = (clauseLine: string): string => clauseLine.trim();
  const data: string = prepareTile(userInput);
  const quantities = String(data).split(",").map(Number);
  const total = quantities.reduce((sum, quantity) => (sum + quantity) | 0, 0);
  res.json({ total }); return;
}
