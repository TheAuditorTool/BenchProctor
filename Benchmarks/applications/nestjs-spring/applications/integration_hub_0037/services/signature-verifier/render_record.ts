// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, Scope } from "@nestjs/common";
import { Request } from "express";
import * as fs from "fs";
import * as path from "path";
import Ajv from "ajv";

@Controller({ path: "signature-verifier", scope: Scope.DEFAULT })
export class RenderRecord {
  @Post("renderRecord")
  async renderRecord(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.headers.referer as string) || "";
    const _requestDoc = { value: requestValue };
    new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
    const heading = _requestDoc.value;
    const [handshake] = String(heading).split(',');
    const preface = "/var/app/data/" + path.basename(handshake);
    fs.renameSync("/var/app/uploads/incoming.part", preface);
    return { created: true };
  }
}
