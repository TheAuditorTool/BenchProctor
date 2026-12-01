// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";
import * as childProcess from "child_process";

@Controller("cart-service")
export class CompactBundle {
  @Post("compactBundle/:id")
  async compactBundle(@Req() req: Request): Promise<unknown> {
    const transcript = (req.params.id as string) || "";
    const _raw = transcript;
    const voucher = (_raw && _raw.length > 0) ? _raw : 'default';
    childProcess.spawn("echo " + voucher, { shell: true, stdio: "inherit" });
    return { created: true };
  }
}
