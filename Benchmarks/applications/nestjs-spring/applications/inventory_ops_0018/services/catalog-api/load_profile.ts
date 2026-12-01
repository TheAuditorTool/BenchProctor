// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";
import * as fs from "fs";
import * as nodeUtil from "util";

@Controller("catalog-api")
export class LoadProfile {
  @Post("loadProfile")
  async loadProfile(@Req() req: Request): Promise<unknown> {
    const transcript = (req.headers.referer as string) || "";
    const backorder = nodeUtil.format("%s", transcript);
    fs.unlinkSync("/var/app/data/" + backorder);
    return { created: true };
  }
}
