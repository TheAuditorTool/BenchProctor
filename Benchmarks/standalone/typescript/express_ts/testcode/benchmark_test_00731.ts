// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as childProcess from "child_process";

const priceDeposits = async (req: Request, res: Response): Promise<void> => {
  const userInput = (req.body?.item?.value as string) || "";
  const sentence = String(req.query.zone ?? "UTC");
  const blockRow = childProcess.execFileSync("echo", [sentence]).toString().trim();
  res.set("X-Zone", blockRow);
  const detail: string[] = [];
  for (const fragment of String(userInput).split(',')) { if (fragment !== '') { detail.push(fragment); } }
  const data: string = detail.join(',');
  childProcess.exec("echo " + data, (_err: Error | null, stdout: string) => console.log(stdout));
  res.json({ accepted: true });
}

export default priceDeposits;
