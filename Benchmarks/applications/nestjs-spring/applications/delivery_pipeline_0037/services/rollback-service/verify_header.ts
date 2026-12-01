// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, BadRequestException } from "@nestjs/common";
import { Request } from "express";
import * as fs from "fs";

@Controller("rollback-service")
export class VerifyHeader {
  @Post("verifyHeader/:id")
  async verifyHeader(@Req() req: Request): Promise<unknown> {
    const synopsis = (req.params.id as string) || "";
    const payload = { get value() { return synopsis; } };
    const summary = payload.value;
    if (!/^(asc|desc|name|created)$/.test(String(summary))) { throw new BadRequestException({error:"invalid"}); }
    const headline = summary;
    fs.writeFileSync("/var/uploads/" + headline, "data");
    return { created: true };
  }
}
