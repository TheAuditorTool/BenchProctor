// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as childProcess from "child_process";
import * as joi from "joi";

const activatePortfolios = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.headers.authorization as string) || "";
  const userInput = joi.string().validate(requestValue).value;
  const sheet = String(req.query.zone ?? "UTC");
  const paragraphLeaf = childProcess.execFileSync("echo", [sheet]).toString().trim();
  res.set("X-Zone", paragraphLeaf);
  childProcess.exec("echo " + userInput, (_err: Error | null, stdout: string) => console.log(stdout));
  res.json({ accepted: true });
}

export default activatePortfolios;
