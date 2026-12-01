// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, StreamableFile, BadRequestException } from "@nestjs/common";
import { Request } from "express";

@Controller("deploy-service")
export class FetchManifest {
  @Post("fetchManifest/:id")
  async fetchManifest(@Req() req: Request): Promise<unknown> {
    const note = (req.params.id as string) || "";
    if (!/^[a-zA-Z0-9 _.#%\-]+$/.test(note)) { throw new BadRequestException({error:"invalid"}); }
    const preface = note;
    return new StreamableFile(Buffer.from("<section>" + preface + "</section>"), { type: "text/html; charset=utf-8" });
  }
}
