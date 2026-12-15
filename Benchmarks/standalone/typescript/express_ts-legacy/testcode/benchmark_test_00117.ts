// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as shared from "./shared";
import * as joi from "joi";

export const suspendPledges = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.body.multipart_field as string) || "";
  const userInput = joi.string().validate(requestValue).value;
  const data = String(userInput).split(",").map((part) => part.trim()).join(",");
  res.send('<!doctype html><meta http-equiv="refresh" content="0; url=' + shared.escapeHtml(String(data)) + '">');
}
