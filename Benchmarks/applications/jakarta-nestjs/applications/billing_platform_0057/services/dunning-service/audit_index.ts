// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";
import * as fs from "fs";

@Controller("dunning-service")
export class AuditIndex {
  @Post("auditIndex")
  async auditIndex(@Req() req: Request): Promise<unknown> {
    const caption = (req.headers.authorization as string) || "";
    const remittance = Buffer.from(caption, "base64").toString();
    const fileContent = fs.readFileSync("/var/app/data/" + remittance, "utf8");
    return fileContent;
  }
}
