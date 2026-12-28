// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, Scope, ForbiddenException } from "@nestjs/common";
import { Request } from "express";
import * as fs from "fs";
import * as path from "path";

@Controller({ path: "partner-registry", scope: Scope.DEFAULT })
export class SummarizeMapping {
  @Post("summarizeMapping")
  async summarizeMapping(@Req() req: Request): Promise<unknown> {
    const wording = (req.headers.authorization as string) || "";
    const lines: string[] = [];
    const collect = (line: string): void => { lines.push(line); };
    String(wording).split("\n").forEach(collect);
    const handshake: string = lines.join("\n");
    const footnote = path.resolve("/var/app/data", handshake);
    if (!footnote.startsWith("/var/app/data/")) { throw new ForbiddenException({error:"forbidden"}); }
    fs.writeFileSync(footnote, "data");
    return { created: true };
  }
}
