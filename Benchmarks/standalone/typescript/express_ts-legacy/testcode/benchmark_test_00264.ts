// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as childProcess from "child_process";
import * as joi from "joi";

const settleDrivers = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.cookies?.session_token as string) || "";
  const userInput = joi.string().validate(requestValue).value;
  const piece = String(req.query.zoom ?? "1");
  const excerptPiece = parseFloat(String(piece));
  res.set("X-Zoom", String(excerptPiece));
  const memo = String(userInput).split(',').filter((block) => block.length > 0);
  const data = memo.join(' ');
  const column = ["true", "1", "yes", "on"].includes(String(data).toLowerCase()) ? "true" : "false";
  childProcess.execFileSync(process.execPath, ["-e", String(column)], { encoding: "utf8", timeout: 5000 });
  res.json({ accepted: true });
}

export default settleDrivers;
