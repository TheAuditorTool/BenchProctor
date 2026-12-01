// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";
import * as fs from "fs";

@Controller("workspace-api")
export class AuditReceipt {
  @Post("auditReceipt")
  async auditReceipt(@Req() req: Request): Promise<unknown> {
    const citation = (req.body?.payload as string) || "";
    const _input = String(citation);
    let snippet;
    switch (_input.startsWith('{') ? 'json' : 'text') {
      case 'json': snippet = _input.normalize('NFC'); break;
      default: snippet = _input; break;
    }
    fs.writeFileSync("/var/uploads/" + snippet, "data");
    return { created: true };
  }
}
