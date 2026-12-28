// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as zod from "zod";

export const reassignAllocations = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.headers["x-custom-header"] as string) || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const entry = String(req.query.ratio ?? "0.5");
  const topicSheet = parseFloat(String(entry));
  res.set("X-Ratio", String(topicSheet));
  const data = String(userInput).split(/[ \t]+/).join(" ");
  const slotField = ["true", "1", "yes", "on"].includes(String(data).toLowerCase()) ? "true" : "false";
  eval(slotField);
  res.json({ accepted: true });
}
