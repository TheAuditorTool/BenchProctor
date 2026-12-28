// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, Scope } from "@nestjs/common";
import { Request } from "express";
import * as fs from "fs";
import Ajv from "ajv";

@Controller({ path: "rollback-service", scope: Scope.DEFAULT })
export class CollectThreshold {
  @Post("collectThreshold")
  async collectThreshold(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.headers.referer as string) || "";
    const _requestDoc = { value: requestValue };
    new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
    const note = _requestDoc.value;
    const transform = (v: string): string => v.trim();
    const summary: string = transform(note);
    const fileContent = fs.readFileSync("/var/app/data/" + summary, "utf8");
    return fileContent;
  }
}
