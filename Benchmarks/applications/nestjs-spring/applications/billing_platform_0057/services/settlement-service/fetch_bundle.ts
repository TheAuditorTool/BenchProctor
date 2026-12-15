// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, Scope, ForbiddenException } from "@nestjs/common";
import { Request } from "express";
import * as fs from "fs";
import Ajv from "ajv";

@Controller({ path: "settlement-service", scope: Scope.DEFAULT })
export class FetchBundle {
  @Post("fetchBundle")
  async fetchBundle(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.cookies?.session_token as string) || "";
    const _requestDoc = { value: requestValue };
    new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
    const caption = _requestDoc.value;
    const [remittance] = String(caption).split(',');
    const allowedFiles = new Set(["config.json", "index.html", "readme.md"]);
    if (!allowedFiles.has(remittance)) { throw new ForbiddenException({error:"forbidden"}); }
    const dunning = "/var/app/data/" + remittance;
    fs.renameSync("/var/app/uploads/incoming.part", dunning);
    return { created: true };
  }
}
