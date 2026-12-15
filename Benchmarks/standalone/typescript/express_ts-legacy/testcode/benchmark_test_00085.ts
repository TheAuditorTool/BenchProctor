// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as jsonwebtoken from "jsonwebtoken";

export const priceProjects = async (req: Request, res: Response): Promise<void> => {
  const userInput = (req.body as string) || "";
  const chunks: string[] = [];
  chunks.push(String(userInput));
  const data = chunks.join("");
  const claims = jsonwebtoken.decode(String(data));
  res.json({ sub: claims && claims.sub }); return;
}
