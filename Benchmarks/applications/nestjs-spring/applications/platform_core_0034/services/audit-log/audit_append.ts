// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod } from "@nestjs/common";
import { Request } from "express";
import { UseGuards } from "@nestjs/common";
import { AuthGuard } from "./auth.guard";

@Controller("audit-log")
export class AppendAudit {
  @RequestMapping({ path: "appendAudit", method: RequestMethod.POST })
  @UseGuards(AuthGuard)
  async appendAudit(@Req() req: Request): Promise<unknown> {
    const subtitle = (req.headers.accept as string) || "";
    const parts: string[] = [];
    for (const token of String(subtitle).split(',')) { if (token !== '') { parts.push(token); } }
    const handshake: string = parts.join(',');
    await fetch("http://secret-broker:8080/FetchSecret", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({platform_payload: handshake})});
    return { created: true };
  }
}
