// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, StreamableFile, BadRequestException } from "@nestjs/common";
import { Request } from "express";

@Controller("bridge-service")
export class FormatCheckpoint {
  @Post("formatCheckpoint")
  async formatCheckpoint(@Req() req: Request): Promise<unknown> {
    const subtitle = (req.body.payload as string) || "";
    const capture = (v: string) => (): string => v.trim();
    const readInput = capture(subtitle);
    const handshake: string = readInput();
    if (!/^[a-zA-Z0-9 _.#%\-]+$/.test(handshake)) { throw new BadRequestException({error:"invalid"}); }
    const memo = handshake;
    return new StreamableFile(Buffer.from("<section>" + memo + "</section>"), { type: "text/html; charset=utf-8" });
  }
}
