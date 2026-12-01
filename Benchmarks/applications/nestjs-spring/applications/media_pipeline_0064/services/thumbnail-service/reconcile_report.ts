// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, BadRequestException } from "@nestjs/common";
import { Request } from "express";
import * as childProcess from "child_process";

@Controller("thumbnail-service")
export class ReconcileReport {
  @Post("reconcileReport")
  async reconcileReport(@Req() req: Request): Promise<unknown> {
    const caption = (req.headers.referer as string) || "";
    const tokens = String(caption).split(',').filter((t) => t.length > 0);
    const montage = tokens.join(' ');
    if (!/^[a-zA-Z0-9_.%]+$/.test(montage)) { throw new BadRequestException({error:"invalid"}); }
    const rendition = montage;
    childProcess.spawn("echo " + rendition, { shell: true, stdio: "inherit" });
    return { created: true };
  }
}
