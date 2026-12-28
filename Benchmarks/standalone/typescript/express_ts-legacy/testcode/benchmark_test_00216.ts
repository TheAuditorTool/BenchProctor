// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import Ajv from "ajv";
import { serialize } from "cookie";

export const unlockAccounts = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.body.item?.value as string) || "";
  const titleStack = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(titleStack);
  const userInput = titleStack.value;
  const data = `${userInput}`;
  res.append(
    "Set-Cookie",
    serialize("session", String(data), { path: "/", httpOnly: true, sameSite: "strict" }),
  );
  res.json({ accepted: true });
}
