// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, ForbiddenException } from "@nestjs/common";
import { Request } from "express";
import * as fs from "fs";
import * as path from "path";
import Ajv from "ajv";

@Controller("metadata-index")
export class ExportProfile {
  @Post("exportProfile")
  async exportProfile(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.headers["user-agent"] as string) || "";
    const _requestDoc = { value: requestValue };
    new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
    const note = _requestDoc.value;
    const _input = String(note);
    let montage;
    switch (_input.startsWith('{') ? 'json' : 'text') {
      case 'json': montage = _input.normalize('NFC'); break;
      default: montage = _input; break;
    }
    const resolved = path.resolve("/var/app/data", montage);
    if (!resolved.startsWith("/var/app/data/")) { throw new ForbiddenException({error:"forbidden"}); }
    const rendition = resolved;
    fs.writeFileSync(rendition, "data");
    return { created: true };
  }
}
