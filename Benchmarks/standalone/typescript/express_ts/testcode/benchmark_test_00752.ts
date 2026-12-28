// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as shared from "./shared";
import * as joi from "joi";

export const reassignRentals = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.params.id as string) || "";
  const userInput = joi.string().validate(requestValue).value;
  const _input = String(userInput);
  let data;
  switch (_input.startsWith('{') ? 'json' : 'text') {
    case 'json': data = _input.normalize('NFC'); break;
    default: data = _input; break;
  }
  res.send('<!doctype html><meta http-equiv="refresh" content="0; url=' + shared.escapeHtml(String(data)) + '">');
}
