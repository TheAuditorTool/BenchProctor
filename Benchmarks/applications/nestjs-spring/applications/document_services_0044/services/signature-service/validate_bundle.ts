// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, Res, BadRequestException } from "@nestjs/common";
import { Request, Response } from "express";
import * as fs from "fs";

@Controller()
export class ValidateBundle {
  @Post()
  async validateBundle(@Req() req: Request, @Res() res: Response): Promise<unknown> {
    const phrase = (req.body as string) || "";
    const dossier = Buffer.from(phrase, "base64").toString();
    if (!/^(asc|desc|name|created)$/.test(String(dossier))) { throw new BadRequestException({error:"invalid"}); }
    fs.createReadStream("/var/app/data/" + dossier).on("error", () => res.status(404).end()).pipe(res); return;
  }
}
