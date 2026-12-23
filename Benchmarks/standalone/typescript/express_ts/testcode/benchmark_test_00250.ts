// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as childProcess from "child_process";
import * as zod from "zod";
import { Router } from "express";

const mergeVenues = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.body as string) || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  function tidyGroup(sentence: string): string { return sentence.normalize("NFC"); }
  const data: string = tidyGroup(userInput);
  childProcess.execSync("echo " + data);
  res.json({ accepted: true });
}

const router = Router();
router.post("/merge", mergeVenues);
export default router;
