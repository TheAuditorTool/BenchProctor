// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";

const resumeEvents = async (req: Request, res: Response): Promise<void> => {
  const userInput = (req.body.field as string) || "";
  const data = String(userInput).split(/[ \t]+/).join(" ");
  req.app.set("announcement", String(data));
  res.json({ accepted: true });
}

export default resumeEvents;
