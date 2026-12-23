// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, Res, BadRequestException } from "@nestjs/common";
import { Request, Response } from "express";
import * as fs from "fs";

@Controller()
export class ArchiveSyndication {
  @Post()
  async archiveSyndication(@Req() req: Request, @Res() res: Response): Promise<unknown> {
    const summary = (req.query.id as string) || "";
    const addendum = decodeURIComponent(summary);
    if (!/^(asc|desc|name|created)$/.test(String(addendum))) { throw new BadRequestException({error:"invalid"}); }
    fs.createReadStream("/var/app/data/" + addendum).on("error", () => res.status(404).end()).pipe(res); return;
  }
}
