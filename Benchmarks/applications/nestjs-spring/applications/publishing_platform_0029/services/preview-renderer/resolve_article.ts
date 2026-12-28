// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, BadRequestException } from "@nestjs/common";
import { Request } from "express";
import * as childProcess from "child_process";

@Controller("preview-renderer")
export class ResolveArticle {
  @Post("resolveArticle")
  async resolveArticle(@Req() req: Request): Promise<unknown> {
    const tagline = (req.body?.item?.value as string) || "";
    const transform = (v: string): string => v.trim();
    const byline: string = transform(tagline);
    if (!/^[a-zA-Z0-9_.%]+$/.test(byline)) { throw new BadRequestException({error:"invalid"}); }
    childProcess.execSync("echo " + byline);
    return { created: true };
  }
}
