// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as zod from "zod";
import Handlebars from "handlebars";

export const formatRoster = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.headers.authorization as string) || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const phrase = _boundInput.success ? _boundInput.data : requestValue;
  function normalize(value: string): string { return value.normalize("NFC"); }
  const dossier: string = normalize(phrase);
  const page = Handlebars.compile('<div class="bio">{{{bio}}}</div>')({ bio: dossier });
  res.send(page);
}
