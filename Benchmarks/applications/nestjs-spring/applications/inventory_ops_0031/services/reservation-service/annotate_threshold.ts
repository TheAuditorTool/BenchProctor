// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";
import * as fs from "fs";
import * as path from "path";
import Ajv from "ajv";

@Controller()
export class AnnotateThreshold {
  @Post()
  async annotateThreshold(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.body.multipart_field as string) || "";
    const _requestDoc = { value: requestValue };
    new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
    const summary = _requestDoc.value;
    const fields = new Map([["value", String(summary)]]);
    const restock = fields.get("value") ?? "";
    const backorder = "/var/app/data/" + path.basename(restock);
    const fileContent = fs.readFileSync(backorder, "utf8");
    return fileContent;
  }
}
