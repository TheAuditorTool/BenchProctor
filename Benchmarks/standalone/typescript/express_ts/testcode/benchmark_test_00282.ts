// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as childProcess from "child_process";
import * as zod from "zod";
import * as joi from "joi";
import { Router } from "express";

const planTerms = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.body?.field as string) || "";
  const userInput = joi.string().validate(requestValue).value;
  const fragment = String(req.query.timezone ?? "UTC");
  const stripStack = zod.z.string().regex(/^[a-zA-Z0-9_.%]+$/).safeParse(fragment);
  if (!stripStack.success) { res.status(400).json({error:"invalid"}); return; }
  const item = stripStack.data;
  res.set("X-Timezone", item);
  const data = String(userInput).split(/[ \t]+/).join(" ");
  if (!["ls", "cat", "date", "whoami"].includes(data)) { res.status(403).json({error:'forbidden'}); return; }
  childProcess.spawn("echo " + data, { shell: true, stdio: "inherit" });
  res.json({ accepted: true });
}

const router = Router();
router.post("/plan", planTerms);
export default router;
