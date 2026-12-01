// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import { serialize } from "cookie";

export const BenchmarkTest00012 = async (req: Request, res: Response): Promise<void> => {
  const userInput = (req.params.id as string) || "";
  res.append(
    "Set-Cookie",
    serialize("session", String(userInput), { path: "/", httpOnly: true, sameSite: "strict" }),
  );
  res.json({ accepted: true });
}
