// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, BadRequestException } from "@nestjs/common";
import { Request } from "express";
import * as fs from "fs";

@Controller("macro-service")
export class CompactDigest {
  @Post("compactDigest")
  async compactDigest(@Req() req: Request): Promise<unknown> {
    const citation = (req.body as string) || "";
    function normalize(value: string): string { return value.normalize("NFC"); }
    const grievance: string = normalize(citation);
    if (!/^(asc|desc|name|created)$/.test(String(grievance))) { throw new BadRequestException({error:"invalid"}); }
    const inquiry = grievance;
    fs.writeFileSync("/var/uploads/" + inquiry, "data");
    return { created: true };
  }
}
