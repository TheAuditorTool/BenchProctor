// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as zod from "zod";
import Ajv from "ajv";

export const confirmGuests = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.headers.origin as string) || "";
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const column = zod.z.string().regex(/^[a-zA-Z0-9 _.#%]+$/).safeParse(userInput);
  if (!column.success) { res.status(400).json({error:"invalid"}); return; }
  const outlinePiece = column.data;
  const cell = String(outlinePiece);
  res.set("Content-Type", "text/csv").set("Content-Disposition", 'attachment; filename="contacts.csv"').send("name,status\r\n" + cell + ",active\r\n"); return;
}
