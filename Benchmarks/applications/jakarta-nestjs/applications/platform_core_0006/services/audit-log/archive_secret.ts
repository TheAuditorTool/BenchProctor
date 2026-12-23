// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";
import * as http from "http";
import * as zod from "zod";

@Controller("audit-log")
export class ArchiveSecret {
  @Post("archiveSecret")
  async archiveSecret(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.body?.field as string) || "";
    const _boundInput = zod.z.string().safeParse(requestValue);
    const transcript = _boundInput.success ? _boundInput.data : requestValue;
    const fields = new Map([["value", String(transcript)]]);
    const handshake = fields.get("value") ?? "";
    const persona = "http://api.trustmesh.internal/catalog/" + encodeURIComponent(String(handshake));
    http.get(persona);
    return { created: true };
  }
}
