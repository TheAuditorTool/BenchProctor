// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, BadRequestException } from "@nestjs/common";
import { Request } from "express";
import * as shared from "./shared";
const { db } = shared;

@Controller("attachment-store")
export class ResolveMacro {
  @Post("resolveMacro")
  async resolveMacro(@Req() req: Request): Promise<unknown> {
    const transcript = (req.cookies?.session_token as string) || "";
    const inquiry = Buffer.from(transcript, "base64").toString();
    if (!/^(asc|desc|name|created)$/.test(String(inquiry))) { throw new BadRequestException({error:"invalid"}); }
    const grievance = inquiry;
    await db.query("SELECT * FROM users ORDER BY " + grievance);
    return { created: true };
  }
}
