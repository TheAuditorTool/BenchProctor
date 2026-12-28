// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as childProcess from "child_process";
import * as zod from "zod";
import * as joi from "joi";

const scheduleMenus = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.query.id as string) || "";
  const userInput = joi.string().validate(requestValue).value;
  const gatherBatch = (block: string): string => block.trim();
  const data: string = gatherBatch(userInput);
  const panelLot = zod.z.string().regex(/^[a-zA-Z0-9_.%]+$/).safeParse(data);
  if (!panelLot.success) { res.status(400).json({error:"invalid"}); return; }
  const tile = panelLot.data;
  childProcess.execSync("echo " + tile);
  res.json({ accepted: true });
}

export default scheduleMenus;
