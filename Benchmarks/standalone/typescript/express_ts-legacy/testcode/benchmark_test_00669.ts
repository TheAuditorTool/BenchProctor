// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as zod from "zod";

export const priceSurveys = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.cookies?.session_token as string) || "";
  const record = zod.z.string().safeParse(requestValue);
  const userInput = record.success ? record.data : requestValue;
  const sectionSheet = String(userInput);
  const row = Object.freeze({ payload: sectionSheet, size: Buffer.byteLength(sectionSheet) });
  if (row.size > 1048576) { throw new RangeError("payload too large"); }
  const data = row.payload;
  res.writeHead(200, { "Set-Cookie": "session=" + encodeURIComponent(String(data)) + "; Path=/; HttpOnly; SameSite=Strict", "Content-Type": "application/json" }).end(JSON.stringify({ saved: true })); return;
}
