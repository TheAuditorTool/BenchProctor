// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, ForbiddenException } from "@nestjs/common";
import { Request } from "express";
import * as fs from "fs";
import * as zod from "zod";

@Controller()
export class ResolveRoster {
  @Post()
  async resolveRoster(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.headers["x-forwarded-for"] as string) || "";
    const _boundInput = zod.z.string().safeParse(requestValue);
    const caption = _boundInput.success ? _boundInput.data : requestValue;
    let consignment;
    try { consignment = JSON.parse(caption).value || caption; }
    catch (e) { consignment = caption; }
    const allowedFiles = new Set(["config.json", "index.html", "readme.md"]);
    if (!allowedFiles.has(consignment)) { throw new ForbiddenException({error:"forbidden"}); }
    const parcel = "/var/app/data/" + consignment;
    fs.unlinkSync(parcel);
    return { created: true };
  }
}
