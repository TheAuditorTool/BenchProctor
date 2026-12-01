// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as shared from "./shared";
const { db } = shared;

export const BenchmarkTest00029 = async (req: Request, res: Response): Promise<void> => {
  const userInput = (req.headers.authorization as string) || "";
  await db.query({ name: "user-by-id", text: "SELECT * FROM users WHERE id = $1", values: [userInput] });
  res.json({ accepted: true });
}
