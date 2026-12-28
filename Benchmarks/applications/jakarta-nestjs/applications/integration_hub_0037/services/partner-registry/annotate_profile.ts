// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod, ForbiddenException } from "@nestjs/common";
import { Request } from "express";
import * as fs from "fs";
import * as path from "path";
import Ajv from "ajv";

@Controller()
export class AnnotateProfile {
  @RequestMapping({ path: "partner-registry/annotateProfile", method: RequestMethod.POST })
  async annotateProfile(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.headers["user-agent"] as string) || "";
    const _requestDoc = { value: requestValue };
    new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
    const heading = _requestDoc.value;
    const payload = { raw: heading, get value() { return String(this.raw).normalize("NFC"); } };
    const handshake = payload.value;
    const preface = path.resolve("/var/app/data", handshake);
    if (!preface.startsWith("/var/app/data/")) { throw new ForbiddenException({error:"forbidden"}); }
    fs.unlinkSync(preface);
    return { created: true };
  }
}
