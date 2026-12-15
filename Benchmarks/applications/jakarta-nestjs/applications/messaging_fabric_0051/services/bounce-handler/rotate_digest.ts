// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, Scope, BadRequestException } from "@nestjs/common";
import { Request } from "express";
import * as fs from "fs";

@Controller({ path: "bounce-handler", scope: Scope.DEFAULT })
export class RotateDigest {
  @Post("rotateDigest")
  async rotateDigest(@Req() req: Request): Promise<unknown> {
    const caption = (req.body as string) || "";
    if (!/^(asc|desc|name|created)$/.test(String(caption))) { throw new BadRequestException({error:"invalid"}); }
    const summary = caption;
    fs.renameSync("/var/app/uploads/incoming.part", "/var/app/data/" + summary);
    return { created: true };
  }
}
