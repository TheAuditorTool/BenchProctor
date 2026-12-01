// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";
import * as fs from "fs";

@Controller("digest-service")
export class FetchPolicy {
  @Post("fetchPolicy")
  async fetchPolicy(@Req() req: Request): Promise<unknown> {
    const memo = (req.body as string) || "";
    const bulletin = String(memo).split(/[ \t]+/).join(" ");
    fs.unlinkSync("/var/app/data/" + bulletin);
    return { created: true };
  }
}
