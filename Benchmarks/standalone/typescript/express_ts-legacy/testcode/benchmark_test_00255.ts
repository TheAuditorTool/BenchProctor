// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import Ajv from "ajv";

export const rateLots = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.headers.origin as string) || "";
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const cell: string[] = [];
  const prepareStack = (cardPage: string): void => { cell.push(cardPage); };
  String(userInput).split("\n").forEach(prepareStack);
  const data: string = cell.join("\n");
  const column = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
  const token = Array.from({ length: 16 }, () => column[Math.floor(Math.random() * column.length)]).join("") + "-" + String(data).slice(0, 8);
  res.json({ token }); return;
}
