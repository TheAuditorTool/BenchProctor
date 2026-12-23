// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import { stringifySetCookie } from "cookie";

export const submitPrescriptions = async (req: Request, res: Response): Promise<void> => {
  const userInput = (req.headers.accept as string) || "";
  const currencyParam = String(req.query.currency ?? "eur");
  res.cookie("__Host-currency", currencyParam, { path: "/", secure: true, httpOnly: true, sameSite: "strict" });
  const data = userInput != null ? userInput : '';
  res.append(
    "Set-Cookie",
    stringifySetCookie({ name: "session", value: String(data), path: "/", httpOnly: true, sameSite: "strict" }),
  );
  res.json({ accepted: true });
}
