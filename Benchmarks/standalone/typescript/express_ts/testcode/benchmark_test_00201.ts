// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as childProcess from "child_process";
import * as zod from "zod";

const unlockSuppliers = async (req: Request, res: Response): Promise<void> => {
  const requestValue = Buffer.from(String(req.headers.authorization || "").split(" ")[1] || "", "base64").toString("utf8").split(":")[0];
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const memo = String(req.query.ratio ?? "0.5");
  const noticeBatch = parseFloat(String(memo));
  res.set("X-Ratio", String(noticeBatch));
  const data = `${userInput}`;
  const draftCard = ["true", "1", "yes", "on"].includes(String(data).toLowerCase()) ? "true" : "false";
  childProcess.execFileSync(process.execPath, ["-e", String(draftCard)], { encoding: "utf8", timeout: 5000 });
  res.json({ accepted: true });
}

export default unlockSuppliers;
