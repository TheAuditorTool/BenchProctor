// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, Scope, ForbiddenException } from "@nestjs/common";
import { Request } from "express";
import * as fs from "fs";
import * as path from "path";
import Ajv from "ajv";

@Controller({ path: "upload-gateway", scope: Scope.DEFAULT })
export class CollectWindow {
  @Post("collectWindow")
  async collectWindow(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.headers.host as string) || "";
    const _requestDoc = { value: requestValue };
    new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
    const synopsis = _requestDoc.value;
    function normalize(value: string): string { return value.normalize("NFC"); }
    const montage: string = normalize(synopsis);
    const resolved = path.resolve("/var/app/data", montage);
    if (!resolved.startsWith("/var/app/data/")) { throw new ForbiddenException({error:"forbidden"}); }
    const rendition = resolved;
    fs.writeFileSync(rendition, "data");
    return { created: true };
  }
}
