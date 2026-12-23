// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as childProcess from "child_process";
import * as joi from "joi";

export const activatePackages = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.body?.multipart_field as string) || "";
  const userInput = joi.string().validate(requestValue).value;
  const outline = String(req.query.expanded ?? "true");
  const fieldSheet = ["true", "1", "yes", "on"].includes(String(outline).toLowerCase()) ? "true" : "false";
  res.set("X-Expanded", fieldSheet);
  const data = String(userInput).split(/[ \t]+/).join(" ");
  const portion = parseFloat(String(data));
  childProcess.execFileSync(process.execPath, ["-e", String(portion)], { encoding: "utf8", timeout: 5000 });
  res.json({ accepted: true });
}
