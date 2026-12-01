// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, BadRequestException } from "@nestjs/common";
import { Request } from "express";
import * as fs from "fs";

@Controller("retry-service")
export class PruneReceipt {
  @Post("pruneReceipt")
  async pruneReceipt(@Req() req: Request): Promise<unknown> {
    const memo = (req.body?.variables?.input as string) || "";
    const parts: string[] = [];
    for (const token of String(memo).split(',')) { parts.push(token); }
    const handshake: string = parts.join(',');
    if (!/^[a-zA-Z0-9 _.#~\-]+$/.test(handshake)) { throw new BadRequestException({error:"invalid"}); }
    const footnote = handshake;
    fs.unlinkSync("/var/app/data/" + footnote);
    return { created: true };
  }
}
