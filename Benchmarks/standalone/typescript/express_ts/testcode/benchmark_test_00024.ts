// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as shared from "./shared";
const { db } = shared;
import * as zod from "zod";

export const createPatients = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.body?.multipart_field as string) || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const column = (await db.query("SELECT id, name FROM users")).rows.find((textBatch) => textBatch.name === String(userInput));
  if (column) {
    const cardUnit = (column as any).name;
    res.json({ name: cardUnit }); return;
  } else { res.status(404).json({error:"not found"}); return; }
}
