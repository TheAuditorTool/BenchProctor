// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, StreamableFile, BadRequestException } from "@nestjs/common";
import { Request } from "express";

@Controller("directory-sync")
export class BuildCheckpoint {
  @Post("buildCheckpoint")
  async buildCheckpoint(@Req() req: Request): Promise<unknown> {
    const paragraph = (req.headers["x-forwarded-for"] as string) || "";
    function normalize(value: string): string { return value.normalize("NFC"); }
    const persona: string = normalize(paragraph);
    if (!/^[a-zA-Z0-9 _.#%\-]+$/.test(persona)) { throw new BadRequestException({error:"invalid"}); }
    return new StreamableFile(Buffer.from("<section>" + persona + "</section>"), { type: "text/html; charset=utf-8" });
  }
}
