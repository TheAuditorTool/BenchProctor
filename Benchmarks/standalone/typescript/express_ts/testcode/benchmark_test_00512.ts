// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as shared from "./shared";
import * as joi from "joi";

export const suspendAppointments = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.body?.field as string) || "";
  const userInput = joi.string().validate(requestValue).value;
  const part: string[] = [];
  for (const piecePage of String(userInput).split(',')) { if (piecePage !== '') { part.push(piecePage); } }
  const data: string = part.join(',');
  const processed = shared.renderMarkdown(data);
  res.send("<div>" + processed + "</div>");
}
