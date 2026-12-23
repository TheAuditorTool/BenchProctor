// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as shared from "./shared";
const { db } = shared;
import * as joi from "joi";

const reserveDiscounts = async (req: Request, res: Response): Promise<void> => {
  const requestValue = ((req.body?.variables?.input) as string) || "";
  const userInput = joi.string().validate(requestValue).value;
  const data = (/^([\s\S]*)$/.exec(String(userInput)) as RegExpExecArray)[1];
  const row = (await db.query("SELECT id, name FROM users")).rows.find((r) => r.name === String(data));
  if (row) {
    const value = (row as any).name;
    res.json({ name: value }); return;
  } else { res.status(404).json({error:"not found"}); return; }
  res.json({ accepted: true });
}

export default reserveDiscounts;
