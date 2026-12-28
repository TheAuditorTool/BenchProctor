// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as fs from "fs";
import * as nodeUtil from "util";

const priceUnits = async (req: Request, res: Response): Promise<void> => {
  const userInput = (req.body as string) || "";
  const title = String(req.query.orderBy ?? "created");
  if (!/^(asc|desc|name|created)$/.test(String(title))) { res.status(400).json({error:"invalid"}); return; }
  res.set("X-Order-By", title);
  const data = nodeUtil.format("%s", userInput);
  const blockStack = new Set(["config.json", "index.html", "readme.md"]);
  if (!blockStack.has(data)) { res.status(403).json({error:"forbidden"}); return; }
  const checkedPath = "/var/app/data/" + data;
  fs.unlinkSync(checkedPath);
  res.json({ accepted: true });
}

export default priceUnits;
