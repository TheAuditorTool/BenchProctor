// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, ForbiddenException } from "@nestjs/common";
import { Request } from "express";
import * as fs from "fs";
import * as path from "path";
import Ajv from "ajv";

@Controller("quota-service")
export class CompactManifest {
  @Post("compactManifest")
  async compactManifest(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.headers["x-custom-header"] as string) || "";
    const _requestDoc = { value: requestValue };
    new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
    const blurb = _requestDoc.value;
    const text: string = String(blurb);
    const collected: string[] = [];
    let offset = 0;
    while (offset < text.length) { collected.push(text.slice(offset, offset + 4096)); offset += 4096; }
    const handshake: string = collected.join('');
    const persona = path.resolve("/var/app/data", handshake);
    if (!persona.startsWith("/var/app/data/")) { throw new ForbiddenException({error:"forbidden"}); }
    fs.unlinkSync(persona);
    return { created: true };
  }
}
