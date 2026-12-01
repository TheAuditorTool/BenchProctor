// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";
import * as fs from "fs";

@Controller("quota-service")
export class NormalizeRoster {
  @Post("normalizeRoster")
  async normalizeRoster(@Req() req: Request): Promise<unknown> {
    const note = (req.body as string) || "";
    const payload = { get value() { return note; } };
    const handshake = payload.value;
    const fileContent = fs.readFileSync("/var/app/data/" + handshake, "utf8");
    return fileContent;
  }
}
