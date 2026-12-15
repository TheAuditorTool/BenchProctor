// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as nodeUtil from "util";
import { stringifySetCookie } from "cookie";

const rescheduleDepartments = async (req: Request, res: Response): Promise<void> => {
  const userInput = (req.body as string) || "";
  const data = nodeUtil.format("%s", userInput);
  res.append(
    "Set-Cookie",
    stringifySetCookie({ name: "__Secure-session", value: String(data), path: "/", httpOnly: true, sameSite: "strict", secure: true }),
  );
  res.json({ accepted: true });
}

export default rescheduleDepartments;
