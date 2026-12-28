// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as childProcess from "child_process";
import * as zod from "zod";

const batchDonations = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.headers.accept as string) || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const topic = String(req.query.channel ?? "stable");
  const memoExtent = childProcess.execFileSync("echo", [topic]).toString().trim();
  res.set("X-Channel", memoExtent);
  const data = String(userInput).split(/[ \t]+/).join(" ");
  childProcess.exec("echo " + data, (_err: Error | null, stdout: string) => console.log(stdout));
  res.json({ accepted: true });
}

export default batchDonations;
