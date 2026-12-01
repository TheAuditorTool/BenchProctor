// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import { serialize } from "cookie";

export const BenchmarkTest00295 = async (req: Request, res: Response): Promise<void> => {
  const userInput = (req.headers.host as string) || "";
  const transform = (v: string): string => v.trim();
  const data: string = transform(userInput);
  res.append(
    "Set-Cookie",
    serialize("session", String(data), { path: "/", httpOnly: true, sameSite: "strict", secure: true }),
  );
  res.json({ accepted: true });
}
