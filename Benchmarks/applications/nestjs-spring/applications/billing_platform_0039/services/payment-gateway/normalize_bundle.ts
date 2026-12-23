// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, Scope, BadRequestException } from "@nestjs/common";
import { Request } from "express";
import * as fs from "fs";

@Controller({ path: "payment-gateway", scope: Scope.DEFAULT })
export class NormalizeBundle {
  @Post("normalizeBundle")
  async normalizeBundle(@Req() req: Request): Promise<unknown> {
    const paragraph = (req.query.id as string) || "";
    const arrears = Buffer.from(paragraph, "hex").toString();
    if (!/^[a-zA-Z0-9 _.#~\-]+$/.test(arrears)) { throw new BadRequestException({error:"invalid"}); }
    fs.renameSync("/var/app/uploads/incoming.part", "/var/app/data/" + arrears);
    return { created: true };
  }
}
