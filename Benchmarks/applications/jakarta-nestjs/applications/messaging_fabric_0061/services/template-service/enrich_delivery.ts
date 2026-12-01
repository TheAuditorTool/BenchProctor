// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, StreamableFile, BadRequestException } from "@nestjs/common";
import { Request } from "express";

@Controller("template-service")
export class EnrichDelivery {
  @Post("enrichDelivery")
  async enrichDelivery(@Req() req: Request): Promise<unknown> {
    const footnote = (req.headers["user-agent"] as string) || "";
    const capture = (v: string) => (): string => v.trim();
    const readInput = capture(footnote);
    const bulletin: string = readInput();
    if (!/^[a-zA-Z0-9 _.#%\-]+$/.test(bulletin)) { throw new BadRequestException({error:"invalid"}); }
    const memo = bulletin;
    return new StreamableFile(Buffer.from("<section>" + memo + "</section>"), { type: "text/html; charset=utf-8" });
  }
}
