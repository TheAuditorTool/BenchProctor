// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";
import * as fs from "fs";

@Controller("artifact-store")
export class CompactManifest {
  @Post("compactManifest")
  async compactManifest(@Req() req: Request): Promise<unknown> {
    const synopsis = (req.body?.multipart_field as string) || "";
    const pending: string[] = String(synopsis).split(',');
    const collected: string[] = [];
    while (pending.length) { collected.push(pending.shift() ?? ""); }
    const summary: string = collected.join(',');
    fs.writeFileSync("/var/uploads/" + summary, "data");
    return { created: true };
  }
}
