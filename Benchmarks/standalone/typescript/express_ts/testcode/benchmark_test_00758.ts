// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";

const resumeGrants = async (req: Request, res: Response): Promise<void> => {
  const userInput = (req.query.id as string) || "";
  const chunks: string[] = [];
  chunks.push(String(userInput));
  const data = chunks.join("");
  res.location(String(data)).sendStatus(303); return;
}

export default resumeGrants;
