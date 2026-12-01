// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";
import * as fs from "fs";
import * as nodeUtil from "util";

@Controller("promo-service")
export class MergeConfig {
  @Post("mergeConfig")
  async mergeConfig(@Req() req: Request): Promise<unknown> {
    const summary = (req.headers["x-custom-header"] as string) || "";
    const voucher = nodeUtil.format("%s", summary);
    fs.unlinkSync("/var/app/data/" + voucher);
    return { created: true };
  }
}
