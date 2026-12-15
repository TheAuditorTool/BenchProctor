// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, Scope } from "@nestjs/common";
import { Request } from "express";
import * as fs from "fs";
import Ajv from "ajv";

@Controller({ path: "template-store", scope: Scope.DEFAULT })
export class AnnotateBundle {
  @Post("annotateBundle")
  async annotateBundle(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.headers.host as string) || "";
    const _requestDoc = { value: requestValue };
    new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
    const snippet = _requestDoc.value;
    const fields = new Map([["value", String(snippet)]]);
    const note = fields.get("value") ?? "";
    fs.unlinkSync("/var/app/data/" + note);
    return { created: true };
  }
}
