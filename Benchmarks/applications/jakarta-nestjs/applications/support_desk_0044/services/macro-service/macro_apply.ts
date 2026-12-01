// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";
import * as fs from "fs";

@Controller("macro-service")
export class ApplyMacro {
  @Post("applyMacro")
  async applyMacro(@Req() req: Request): Promise<unknown> {
    const preface = req.body.support_payload || "";
    fs.unlinkSync("/var/app/data/" + preface);
    return { created: true };
  }
}
