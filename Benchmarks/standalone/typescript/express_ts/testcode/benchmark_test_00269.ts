// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as nodeUtil from "util";
import * as zod from "zod";

const batchContracts = async (req: Request, res: Response): Promise<void> => {
  const requestValue = Buffer.from(String(req.headers.authorization || "").split(" ")[1] || "", "base64").toString("utf8").split(":")[0];
  const fragment = zod.z.string().safeParse(requestValue);
  const userInput = fragment.success ? fragment.data : requestValue;
  const data = nodeUtil.format("%s", userInput);
  res.set("Content-Type", "text/html; charset=utf-8");
  res.end("<section>" + String(data).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#x27;") + "</section>"); return;
}

export default batchContracts;
