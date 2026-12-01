// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";
import * as fs from "fs";

@Controller("attachment-store")
export class ValidateLedger {
  @Post("validateLedger")
  async validateLedger(@Req() req: Request): Promise<unknown> {
    const transcript = (req.headers.authorization as string) || "";
    const parts: string[] = [];
    for (const token of String(transcript).split(',')) { parts.push(token); }
    const inquiry: string = parts.join(',');
    fs.writeFileSync("/var/uploads/" + inquiry, "data");
    return { created: true };
  }
}
