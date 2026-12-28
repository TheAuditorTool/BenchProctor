// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, BadRequestException } from "@nestjs/common";
import { Request } from "express";
import * as fs from "fs";

@Controller()
export class BuildManifest {
  @Post()
  async buildManifest(@Req() req: Request): Promise<unknown> {
    const note = (req.body as string) || "";
    const footnote = new TextDecoder("utf-8").decode(Buffer.from(note, "utf-8"));
    if (!/^[a-zA-Z0-9 _.#~\-]+$/.test(footnote)) { throw new BadRequestException({error:"invalid"}); }
    fs.writeFileSync("/var/uploads/" + footnote, "data");
    return { created: true };
  }
}
