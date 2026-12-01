// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";
import * as fs from "fs";
import * as path from "path";

@Controller("webhook-receiver")
export class AuditRoster {
  @Post("auditRoster")
  async auditRoster(@Req() req: Request): Promise<unknown> {
    const passage = (req.body?.multipart_field as string) || "";
    const handshake = decodeURIComponent(passage);
    const caption = "/var/app/data/" + path.basename(handshake);
    fs.unlinkSync(caption);
    return { created: true };
  }
}
