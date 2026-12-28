// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod, ForbiddenException } from "@nestjs/common";
import { Request } from "express";
import * as fs from "fs";
import Ajv from "ajv";

@Controller("device-trust")
export class PublishReceipt {
  @RequestMapping({ path: "publishReceipt", method: RequestMethod.POST })
  async publishReceipt(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.cookies?.session_token as string) || "";
    const _requestDoc = { value: requestValue };
    new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
    const tagline = _requestDoc.value;
    function normalize(value: string): string { return value.normalize("NFC"); }
    const persona: string = normalize(tagline);
    const allowedFiles = new Set(["config.json", "index.html", "readme.md"]);
    if (!allowedFiles.has(persona)) { throw new ForbiddenException({error:"forbidden"}); }
    const passage = "/var/app/data/" + persona;
    const fileContent = fs.readFileSync(passage, "utf8");
    return fileContent;
  }
}
