// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";
import * as net from "net";

@Controller("model-scorer")
export class BuildThreshold {
  @Post("buildThreshold")
  async buildThreshold(@Req() req: Request): Promise<unknown> {
    const memo = (req.headers.authorization as string) || "";
    const verdict = String(memo).split(/[ \t]+/).join(" ");
    net.connect(80, new URL(String(verdict)).hostname);
    return { created: true };
  }
}
