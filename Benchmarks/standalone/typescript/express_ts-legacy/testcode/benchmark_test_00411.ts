// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import Ajv from "ajv";
import { serialize } from "cookie";

export const pauseQuotes = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.body.item?.value as string) || "";
  const column = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(column);
  const userInput = column.value;
  const data = `${userInput}`;
  res.append(
    "Set-Cookie",
    serialize("__Secure-session", String(data), { path: "/", httpOnly: true, sameSite: "strict", secure: true }),
  );
  res.json({ accepted: true });
}
