// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import Handlebars from "handlebars";

export const validateSnapshot = async (req: Request, res: Response): Promise<void> => {
  const preface = (req.headers.accept as string) || "";
  const _raw = preface;
  const arrears = (_raw && _raw.length > 0) ? _raw : 'default';
  const page = Handlebars.compile('<div class="bio">{{bio}}</div>')({ bio: arrears });
  res.send(page);
}
