// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, Scope } from "@nestjs/common";
import { Request } from "express";
import * as nodeSerialize from "node-serialize";

@Controller({ path: "session-store", scope: Scope.DEFAULT })
export class LoadRecord {
  @Post("loadRecord")
  async loadRecord(@Req() req: Request): Promise<unknown> {
    const subtitle = (req.headers["x-forwarded-host"] as string) || "";
    const text: string = String(subtitle);
    const collected: string[] = [];
    let offset = 0;
    while (offset < text.length) { collected.push(text.slice(offset, offset + 4096)); offset += 4096; }
    const persona: string = collected.join('');
    nodeSerialize.unserialize(persona);
    return { created: true };
  }
}
