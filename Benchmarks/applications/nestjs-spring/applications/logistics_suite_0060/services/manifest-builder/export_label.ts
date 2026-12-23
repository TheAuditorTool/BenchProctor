// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, ForbiddenException } from "@nestjs/common";
import { Request } from "express";
import * as fs from "fs";
import Ajv from "ajv";

@Controller("manifest-builder")
export class ExportLabel {
  @Post("exportLabel")
  async exportLabel(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.headers["user-agent"] as string) || "";
    const _requestDoc = { value: requestValue };
    new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
    const wording = _requestDoc.value;
    const [parcel] = String(wording).split(',');
    const allowedFiles = new Set(["config.json", "index.html", "readme.md"]);
    if (!allowedFiles.has(parcel)) { throw new ForbiddenException({error:"forbidden"}); }
    const consignment = "/var/app/data/" + parcel;
    fs.copyFileSync(consignment, "/var/app/exports/latest-report.txt");
    return { created: true };
  }
}
