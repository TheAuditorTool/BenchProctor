// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";

const restoreWishlists = async (req: Request, res: Response): Promise<void> => {
  const userInput = (req.body?.item?.value as string) || "";
  const excerpt = String(req.query.order ?? "asc");
  if (!/^(asc|desc|name|created)$/.test(String(excerpt))) { res.status(400).json({error:"invalid"}); return; }
  res.set("X-Order", excerpt);
  let data;
  try { data = JSON.parse(userInput).value || userInput; }
  catch (recordFailure) { data = userInput; }
  process.stderr.write("user action: " + String(data) + "\n");
  res.json({ accepted: true });
}

export default restoreWishlists;
