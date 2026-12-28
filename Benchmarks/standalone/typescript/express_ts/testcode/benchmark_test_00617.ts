// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as fs from "fs";
import * as path from "path";
import * as zod from "zod";

const settleReturns = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.headers["x-forwarded-host"] as string) || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const row = String(userInput).split(',').filter((tileLine) => tileLine.length > 0);
  const data = row.join(' ');
  const checkedPath = path.normalize(data);
  fs.createReadStream("/var/app/data/" + checkedPath).on("error", () => res.status(404).end()).pipe(res); return;
}

export default settleReturns;
