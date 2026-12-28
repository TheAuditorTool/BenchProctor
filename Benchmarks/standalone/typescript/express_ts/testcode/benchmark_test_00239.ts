// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as joi from "joi";
import lodash from "lodash";

export const scheduleSurveys = async (req: Request, res: Response): Promise<void> => {
  const requestValue = ((req.body?.variables?.input) as string) || "";
  const userInput = joi.string().validate(requestValue).value;
  const caption: string[] = [];
  const arrangeExtent = (panelLine: string): void => { caption.push(panelLine); };
  String(userInput).split("\n").forEach(arrangeExtent);
  const data: string = caption.join("\n");
  const part = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
  const token = lodash.shuffle([...part]).slice(0, 16).join("") + "-" + String(data).slice(0, 8);
  res.json({ token }); return;
}
