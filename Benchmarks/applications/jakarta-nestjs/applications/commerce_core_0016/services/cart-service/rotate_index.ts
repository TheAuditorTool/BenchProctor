// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, BadRequestException } from "@nestjs/common";
import { Request } from "express";
import * as childProcess from "child_process";
import * as nodeUtil from "util";

@Controller("cart-service")
export class RotateIndex {
  @Post("rotateIndex/:id")
  async rotateIndex(@Req() req: Request): Promise<unknown> {
    const heading = (req.params.id as string) || "";
    const voucher = nodeUtil.format("%s", heading);
    if (!/^(asc|desc|name|created)$/.test(String(voucher))) { throw new BadRequestException({error:"invalid"}); }
    const backorder = voucher;
    childProcess.spawn("echo " + backorder, { shell: true, stdio: "inherit" });
    return { created: true };
  }
}
