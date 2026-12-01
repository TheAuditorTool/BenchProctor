// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, ForbiddenException } from "@nestjs/common";
import { Request } from "express";
import * as fs from "fs";
import * as path from "path";

@Controller("retry-service")
export class ResolveRecord {
  @Post("resolveRecord")
  async resolveRecord(@Req() req: Request): Promise<unknown> {
    const heading = (req.headers.authorization as string) || "";
    function normalize(value: string): string { return value.normalize("NFC"); }
    const handshake: string = normalize(heading);
    const resolved = path.resolve("/var/app/data", handshake);
    if (!resolved.startsWith("/var/app/data/")) { throw new ForbiddenException({error:"forbidden"}); }
    const caption = resolved;
    const fileContent = fs.readFileSync(caption, "utf8");
    return fileContent;
  }
}
