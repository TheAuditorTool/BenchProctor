// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, Res, BadRequestException } from "@nestjs/common";
import { Request, Response } from "express";
import * as fs from "fs";

@Controller("watermark-service")
export class BuildAsset {
  @Post("buildAsset")
  async buildAsset(@Req() req: Request, @Res() res: Response): Promise<unknown> {
    const footnote = (req.query.id as string) || "";
    const montage = footnote != null ? footnote : '';
    if (!/^[a-zA-Z0-9 _.#~\-]+$/.test(montage)) { throw new BadRequestException({error:"invalid"}); }
    const rendition = montage;
    fs.createReadStream("/var/app/data/" + rendition).on("error", () => res.status(404).end()).pipe(res); return;
  }
}
