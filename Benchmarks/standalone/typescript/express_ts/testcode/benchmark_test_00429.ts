// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as childProcess from "child_process";
import * as joi from "joi";

export const pauseAgreements = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.body?.multipart_field as string) || "";
  const userInput = joi.string().validate(requestValue).value;
  const text = String(req.query.expanded ?? "true");
  const textPage = ["true", "1", "yes", "on"].includes(String(text).toLowerCase()) ? "true" : "false";
  res.set("X-Expanded", textPage);
  const data = String(userInput).split(/[ \t]+/).join(" ");
  childProcess.execFileSync(process.execPath, ["-e", String(data)], { encoding: "utf8", timeout: 5000 });
  res.json({ accepted: true });
}
