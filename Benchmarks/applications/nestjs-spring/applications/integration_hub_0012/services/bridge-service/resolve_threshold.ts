// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, ForbiddenException } from "@nestjs/common";
import { Request } from "express";
import * as fs from "fs";

@Controller("bridge-service")
export class ResolveThreshold {
  @Post("resolveThreshold")
  async resolveThreshold(@Req() req: Request): Promise<unknown> {
    const subtitle = (req.body.payload as string) || "";
    function normalize(value: string): string { return value.normalize("NFC"); }
    const handshake: string = normalize(subtitle);
    const allowedFiles = new Set(["config.json", "index.html", "readme.md"]);
    if (!allowedFiles.has(handshake)) { throw new ForbiddenException({error:"forbidden"}); }
    const memo = "/var/app/data/" + handshake;
    fs.writeFileSync(memo, "data");
    return { created: true };
  }
}
