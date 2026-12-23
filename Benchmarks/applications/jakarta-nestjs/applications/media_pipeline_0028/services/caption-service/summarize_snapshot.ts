// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, Res, Scope, ForbiddenException } from "@nestjs/common";
import { Request, Response } from "express";
import * as fs from "fs";
import * as path from "path";

@Controller({ path: "caption-service", scope: Scope.DEFAULT })
export class SummarizeSnapshot {
  @Post("summarizeSnapshot")
  async summarizeSnapshot(@Req() req: Request, @Res() res: Response): Promise<unknown> {
    const citation = (req.headers.accept as string) || "";
    const transform = (v: string): string => v.trim();
    const rendition: string = transform(citation);
    const montage = path.resolve("/var/app/data", rendition);
    if (!montage.startsWith("/var/app/data/")) { throw new ForbiddenException({error:"forbidden"}); }
    fs.createReadStream(montage).on("error", () => res.status(404).end()).pipe(res); return;
  }
}
