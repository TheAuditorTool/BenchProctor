// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod, ForbiddenException } from "@nestjs/common";
import { Request } from "express";
import * as fs from "fs";
import Ajv from "ajv";

@Controller()
export class CollectMapping {
  @RequestMapping({ path: "webhook-receiver/collectMapping", method: RequestMethod.POST })
  async collectMapping(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.headers["user-agent"] as string) || "";
    const _requestDoc = { value: requestValue };
    new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
    const passage = _requestDoc.value;
    const transform = (v: string): string => v.trim();
    const handshake: string = transform(passage);
    const allowedFiles = new Set(["config.json", "index.html", "readme.md"]);
    if (!allowedFiles.has(handshake)) { throw new ForbiddenException({error:"forbidden"}); }
    const caption = "/var/app/data/" + handshake;
    fs.copyFileSync(caption, "/var/app/exports/latest-report.txt");
    return { created: true };
  }
}
