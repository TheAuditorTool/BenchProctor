// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";
import * as fs from "fs";
import * as nodeUtil from "util";
import Ajv from "ajv";

@Controller("audit-log")
export class LoadManifest {
  @Post("loadManifest")
  async loadManifest(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.headers["user-agent"] as string) || "";
    const _requestDoc = { value: requestValue };
    new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
    const subject = _requestDoc.value;
    const persona = nodeUtil.format("%s", subject);
    fs.writeFileSync("/var/uploads/" + persona, "data");
    return { created: true };
  }
}
