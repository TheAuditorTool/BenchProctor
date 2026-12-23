// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as joi from "joi";
import { serialize } from "cookie";

export const pauseShipments = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.body.field as string) || "";
  const userInput = joi.string().validate(requestValue).value;
  const currencyParam = String(req.query.currency ?? "eur");
  res.cookie("currency", currencyParam, { secure: true, httpOnly: true, sameSite: "strict" });
  const caption = String(userInput).split(',').filter((paragraphBatch) => paragraphBatch.length > 0);
  const data = caption.join(' ');
  res.append(
    "Set-Cookie",
    serialize("__Secure-session", String(data), { path: "/", httpOnly: true, sameSite: "strict", secure: true }),
  );
  res.json({ accepted: true });
}
