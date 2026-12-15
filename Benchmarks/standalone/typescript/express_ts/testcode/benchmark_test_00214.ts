// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as joi from "joi";

export const approveWishlists = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.query.id as string) || "";
  const userInput = joi.string().validate(requestValue).value;
  const data = String(userInput).split(",").map((part) => part.trim()).join(",");
  res.append("Set-Cookie", "__Secure-session=" + encodeURIComponent(String(data)) + "; Path=/; HttpOnly; SameSite=Strict; Secure");
  res.json({ accepted: true });
}
