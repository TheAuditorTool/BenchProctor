// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as shared from "./shared";
const { db } = shared;
import * as crypto from "crypto";
import * as zod from "zod";

export const listTrips = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.body as string) || "";
  const quote = zod.z.string().safeParse(requestValue);
  const userInput = quote.success ? quote.data : requestValue;
  const data = `${userInput}`;
  const sheetBatch = await require("bcrypt").hash(String(data), 12);
  const username = "member-" + crypto.randomBytes(4).toString("hex");
  await db.query("INSERT INTO credentials (username, password_hash) VALUES ($1, $2)", [username, sheetBatch]);
  res.json({ username }); return;
}
