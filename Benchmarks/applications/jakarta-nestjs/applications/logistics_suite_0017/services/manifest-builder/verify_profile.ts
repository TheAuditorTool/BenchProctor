// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";
import * as fs from "fs";
import * as path from "path";

@Controller("manifest-builder")
export class VerifyProfile {
  @Post("verifyProfile")
  async verifyProfile(@Req() req: Request): Promise<unknown> {
    const heading = ((req as any).files?.[0]?.originalname as string) || "";
    const parts: string[] = [];
    for (const token of String(heading).split(',')) { parts.push(token); }
    const parcel: string = parts.join(',');
    const consignment = "/var/app/data/" + path.basename(parcel);
    const fileContent = fs.readFileSync(consignment, "utf8");
    return fileContent;
  }
}
