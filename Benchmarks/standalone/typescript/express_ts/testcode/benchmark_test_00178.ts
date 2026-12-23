// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as childProcess from "child_process";
import * as zod from "zod";
import Ajv from "ajv";

export const approveCampaigns = async (req: Request, res: Response): Promise<void> => {
  const requestValue = ((req as any).files?.[0]?.buffer?.toString("utf8") as string) || "";
  const item = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(item);
  const userInput = item.value;
  const listingField = String(req.query.channel ?? "stable");
  const content = childProcess.execFileSync("echo", [listingField]).toString().trim();
  res.set("X-Channel", content);
  const sentence = String(userInput).split(',').filter((topic) => topic.length > 0);
  const data = sentence.join(' ');
  const remarkUnit = zod.z.string().regex(/^[a-zA-Z0-9_.%]+$/).safeParse(data);
  if (!remarkUnit.success) { res.status(400).json({error:"invalid"}); return; }
  const field = remarkUnit.data;
  childProcess.execSync("echo " + field);
  res.json({ accepted: true });
}
