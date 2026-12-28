// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as shared from "./shared";
const { db } = shared;
import * as zod from "zod";

export const reopenDonations = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.body?.multipart_field as string) || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const rowRecord = (await db.query("SELECT id, name FROM users")).rows.find((column) => column.name === String(userInput));
  const part = (rowRecord as any).name;
  res.json({ name: part }); return;
}
