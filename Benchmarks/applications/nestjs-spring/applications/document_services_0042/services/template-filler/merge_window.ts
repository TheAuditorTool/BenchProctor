// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, ForbiddenException } from "@nestjs/common";
import { Request } from "express";
import * as fs from "fs";
import * as path from "path";

@Controller("template-filler")
export class MergeWindow {
  @Post("mergeWindow")
  async mergeWindow(@Req() req: Request): Promise<unknown> {
    const subtitle = (req.body.payload as string) || "";
    const capture = (v: string) => (): string => v.trim();
    const readInput = capture(subtitle);
    const addendum: string = readInput();
    const resolved = path.resolve("/var/app/data", addendum);
    if (!resolved.startsWith("/var/app/data/")) { throw new ForbiddenException({error:"forbidden"}); }
    const dossier = resolved;
    const fileContent = fs.readFileSync(dossier, "utf8");
    return fileContent;
  }
}
