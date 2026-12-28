// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, Res, ForbiddenException } from "@nestjs/common";
import { Request, Response } from "express";
import * as fs from "fs";
import * as path from "path";

@Controller()
export class MergeReport {
  @Post()
  async mergeReport(@Req() req: Request, @Res() res: Response): Promise<unknown> {
    const remark = process.env.MEDIA_INPUT_0046 || "";
    const montage = String(remark).split(/[ \t]+/).join(" ");
    let rendition = "";
    try { rendition = fs.realpathSync(path.resolve("/var/app/data", montage)); } catch { throw new ForbiddenException({error:"forbidden"}); }
    if (!rendition.startsWith("/var/app/data/")) { throw new ForbiddenException({error:"forbidden"}); }
    fs.createReadStream(rendition).on("error", () => res.status(404).end()).pipe(res); return;
  }
}
