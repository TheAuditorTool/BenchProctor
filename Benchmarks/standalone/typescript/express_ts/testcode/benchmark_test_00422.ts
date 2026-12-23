// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import { Script } from "node:vm";

export const updateProjects = async (req: Request, res: Response): Promise<void> => {
  const userInput = (req.body as string) || "";
  const data = String(userInput).split(/[ \t]+/).join(" ");
  new Script(String(data)).runInNewContext({ Math });
  res.json({ accepted: true });
}
