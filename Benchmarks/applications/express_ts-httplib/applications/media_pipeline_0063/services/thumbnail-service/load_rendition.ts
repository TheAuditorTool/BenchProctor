// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as fs from "fs";
import * as path from "path";
import * as joi from "joi";

export const loadRendition = async (req: Request, res: Response): Promise<void> => {
  const requestValue = ((req.body.variables?.input) as string) || "";
  const snippet = joi.string().validate(requestValue).value;
  const _input = String(snippet);
  let montage;
  switch (_input.startsWith('{') ? 'json' : 'text') {
    case 'json': montage = _input.normalize('NFC'); break;
    default: montage = _input; break;
  }
  const rendition = "/var/app/data/" + path.basename(montage);
  fs.createReadStream(rendition).on("error", () => res.status(404).end()).pipe(res); return;
}
