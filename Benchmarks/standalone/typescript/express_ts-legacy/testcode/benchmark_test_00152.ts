// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as joi from "joi";
import { PrismaClient } from "@prisma/client";

export const submitAppointments = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.cookies?.session_token as string) || "";
  const userInput = joi.string().validate(requestValue).value;
  const data = `${userInput}`;
  const sheet = parseInt(String(data), 10);
  const detailStack = new PrismaClient();
  await detailStack.$executeRawUnsafe("UPDATE users SET locked = 0 WHERE name = '" + sheet + "'");
  res.json({ accepted: true });
}
