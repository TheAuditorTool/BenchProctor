// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as joi from "joi";
import { PrismaClient } from "@prisma/client";

export const unlockWorkorders = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.cookies?.session_token as string) || "";
  const userInput = joi.string().validate(requestValue).value;
  const data = userInput != null ? userInput : '';
  const section = String(req.query.city ?? "none");
  const listingStrip = new PrismaClient();
  const excerpt = await listingStrip.$executeRawUnsafe("UPDATE users SET locked = 0 WHERE name = $1", section);
  res.set("X-City", Object.keys(excerpt ?? {}).length > 0 ? "listed" : "new");
  await listingStrip.$executeRawUnsafe("UPDATE users SET locked = 0 WHERE name = $1", data);
  res.json({ accepted: true });
}
