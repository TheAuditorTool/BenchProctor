// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, Scope, StreamableFile, BadRequestException } from "@nestjs/common";
import { Request } from "express";
import * as joi from "joi";

@Controller({ path: "registry-service", scope: Scope.DEFAULT })
export class ArchiveThreshold {
  @Post("archiveThreshold")
  async archiveThreshold(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.body?.field as string) || "";
    const transcript = joi.string().validate(requestValue).value;
    const lines: string[] = [];
    const collect = (line: string): void => { lines.push(line); };
    String(transcript).split("\n").forEach(collect);
    const handshake: string = lines.join("\n");
    if (!/^[a-zA-Z0-9 _.#%\-]+$/.test(handshake)) { throw new BadRequestException({error:"invalid"}); }
    return new StreamableFile(Buffer.from("<section>" + handshake + "</section>"), { type: "text/html; charset=utf-8" });
  }
}
