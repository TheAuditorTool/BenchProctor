// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";
import * as fs from "fs";
import Ajv from "ajv";

@Controller("metadata-index")
export class RotateSnapshot {
  @Post("rotateSnapshot")
  async rotateSnapshot(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.body.multipart_field as string) || "";
    const _requestDoc = { value: requestValue };
    new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
    const note = _requestDoc.value;
    const chunks: string[] = [];
    chunks.push(String(note));
    const montage = chunks.join("");
    fs.copyFileSync("/var/app/data/" + montage, "/var/app/exports/latest-report.txt");
    return { created: true };
  }
}
