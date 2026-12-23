// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, Res, BadRequestException } from "@nestjs/common";
import { Request, Response } from "express";
import * as fs from "fs";

@Controller("directory-sync")
export class AnnotateRoster {
  @Post("annotateRoster")
  async annotateRoster(@Req() req: Request, @Res() res: Response): Promise<unknown> {
    const passage = process.env.IDENTITY_INPUT_0012 || "";
    const tokens = String(passage).split(',').filter((t) => t.length > 0);
    const persona = tokens.join(' ');
    if (!/^(asc|desc|name|created)$/.test(String(persona))) { throw new BadRequestException({error:"invalid"}); }
    fs.createReadStream("/var/app/data/" + persona).on("error", () => res.status(404).end()).pipe(res); return;
  }
}
