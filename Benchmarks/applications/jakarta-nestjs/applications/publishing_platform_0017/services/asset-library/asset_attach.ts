// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, BadRequestException } from "@nestjs/common";
import { Request } from "express";
import * as childProcess from "child_process";
import * as zod from "zod";

@Controller()
export class AttachAsset {
  @Post()
  async attachAsset(@Req() req: Request): Promise<unknown> {
    const requestValue = req.body.publishing_payload || "";
    const _boundInput = zod.z.string().safeParse(requestValue);
    const excerpt = _boundInput.success ? _boundInput.data : requestValue;
    if (!/^[a-zA-Z0-9_.%]+$/.test(excerpt)) { throw new BadRequestException({error:"invalid"}); }
    childProcess.spawnSync("sh", { input: "ls -l " + excerpt, encoding: "utf8" });
    return { created: true };
  }
}
