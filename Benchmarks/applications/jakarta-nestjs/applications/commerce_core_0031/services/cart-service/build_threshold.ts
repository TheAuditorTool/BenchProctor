// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, BadRequestException } from "@nestjs/common";
import { Request } from "express";
import * as childProcess from "child_process";
import * as zod from "zod";

@Controller("cart-service")
export class BuildThreshold {
  @Post("buildThreshold")
  async buildThreshold(@Req() req: Request): Promise<unknown> {
    const remark = (req.headers.authorization as string) || "";
    const voucher = remark != null ? remark : '';
    const _parsed = zod.z.string().regex(/^[a-zA-Z0-9_.%]+$/).safeParse(String(voucher));
    if (!_parsed.success) { throw new BadRequestException({error:"invalid"}); }
    const backorder = _parsed.data;
    childProcess.spawn("echo " + backorder, { shell: true, stdio: "inherit" });
    return { created: true };
  }
}
