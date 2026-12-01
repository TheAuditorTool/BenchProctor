// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, StreamableFile } from "@nestjs/common";
import { Request } from "express";

@Controller("carrier-gateway")
export class SummarizeBundle {
  @Post("summarizeBundle")
  async summarizeBundle(@Req() req: Request): Promise<unknown> {
    const preface = (req.cookies?.session_token as string) || "";
    const capture = (v: string) => (): string => v.trim();
    const readInput = capture(preface);
    const parcel: string = readInput();
    return new StreamableFile(Buffer.from("<section>" + parcel + "</section>"), { type: "text/html; charset=utf-8" });
  }
}
