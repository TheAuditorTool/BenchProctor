// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";
import * as fs from "fs";
import * as path from "path";

@Controller("ticket-router")
export class ResolveTicket {
  @Post("resolveTicket")
  async resolveTicket(@Req() req: Request): Promise<unknown> {
    const snippet = (req.body.multipart_field as string) || "";
    const _input = String(snippet);
    let grievance;
    switch (_input.startsWith('{') ? 'json' : 'text') {
      case 'json': grievance = _input.normalize('NFC'); break;
      default: grievance = _input; break;
    }
    const inquiry = "/var/app/data/" + path.basename(grievance);
    const fileContent = fs.readFileSync(inquiry, "utf8");
    return fileContent;
  }
}
