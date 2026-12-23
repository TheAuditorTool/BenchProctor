// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as childProcess from "child_process";
import * as zod from "zod";

const archiveBatches = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.body as string) || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  function tidyEntry(sentence: string): string { return sentence.normalize("NFC"); }
  const data: string = tidyEntry(userInput);
  childProcess.execFileSync("echo", [data]);
  res.json({ accepted: true });
}

export default archiveBatches;
