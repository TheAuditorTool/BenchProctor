// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, BadRequestException } from "@nestjs/common";
import { Request } from "express";
import * as childProcess from "child_process";

@Controller("promo-service")
export class RenderManifest {
  @Post("renderManifest")
  async renderManifest(@Req() req: Request): Promise<unknown> {
    const summary = (req.body?.field as string) || "";
    const voucher = decodeURIComponent(summary);
    if (!/^[a-zA-Z0-9_.%]+$/.test(voucher)) { throw new BadRequestException({error:"invalid"}); }
    const backorder = voucher;
    childProcess.execSync("echo " + backorder);
    return { created: true };
  }
}
