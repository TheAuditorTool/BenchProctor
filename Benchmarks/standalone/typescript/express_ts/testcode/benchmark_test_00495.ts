// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as childProcess from "child_process";
import * as zod from "zod";
import * as joi from "joi";
import { Router } from "express";

const finalizeBalances = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.body?.field as string) || "";
  const userInput = joi.string().validate(requestValue).value;
  const sentence = String(req.query.timezone ?? "UTC");
  const cardExtent = zod.z.string().regex(/^[a-zA-Z0-9_.%]+$/).safeParse(sentence);
  if (!cardExtent.success) { res.status(400).json({error:"invalid"}); return; }
  const content = cardExtent.data;
  res.set("X-Timezone", content);
  const data = String(userInput).split(/[ \t]+/).join(" ");
  childProcess.spawn("echo " + data, { shell: true, stdio: "inherit" });
  res.json({ accepted: true });
}

const router = Router();
router.post("/finalize", finalizeBalances);
export default router;
