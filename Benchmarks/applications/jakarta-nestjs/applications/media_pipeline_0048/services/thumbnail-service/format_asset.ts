// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, BadRequestException } from "@nestjs/common";
import { Request } from "express";
import * as childProcess from "child_process";

@Controller("thumbnail-service")
export class FormatAsset {
  @Post("formatAsset")
  async formatAsset(@Req() req: Request): Promise<unknown> {
    const subject = (req.body.payload as string) || "";
    const _raw = subject;
    const rendition = (_raw && _raw.length > 0) ? _raw : 'default';
    if (!/^[a-zA-Z0-9_.%]+$/.test(rendition)) { throw new BadRequestException({error:"invalid"}); }
    const montage = rendition;
    childProcess.execSync("echo " + montage);
    return { created: true };
  }
}
