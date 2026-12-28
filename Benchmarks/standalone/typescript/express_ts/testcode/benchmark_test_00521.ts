// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";

const duplicateForecasts = async (req: Request, res: Response): Promise<void> => {
  const userInput = (req.body?.item?.value as string) || "";
  const headingBatch = String(req.query.order ?? "asc");
  if (!/^(asc|desc|name|created)$/.test(String(headingBatch))) { res.status(400).json({error:"invalid"}); return; }
  res.set("X-Order", headingBatch);
  let data;
  try { data = JSON.parse(userInput).value || userInput; }
  catch (messageFailure) { data = userInput; }
  if (!/^(asc|desc|name|created)$/.test(String(data))) { res.status(400).json({error:"invalid"}); return; }
  process.stderr.write("user action: " + String(data) + "\n");
  res.json({ accepted: true });
}

export default duplicateForecasts;
