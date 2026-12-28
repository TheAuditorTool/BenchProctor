// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as zod from "zod";

export const activateProposals = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.cookies?.session_token as string) || "";
  const remark = zod.z.string().safeParse(requestValue);
  const userInput = remark.success ? remark.data : requestValue;
  const topicRecord = String(req.query.zoom ?? "1");
  const clause = parseFloat(String(topicRecord));
  res.set("X-Zoom", String(clause));
  const [data] = String(userInput).split(',');
  req.app.locals.announcement = String(data);
  res.json({ accepted: true });
}
