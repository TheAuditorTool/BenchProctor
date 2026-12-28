// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";
import * as childProcess from "child_process";
import Ajv from "ajv";

@Controller()
export class AnnotatePolicy {
  @Post()
  async annotatePolicy(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.headers["x-custom-header"] as string) || "";
    const _requestDoc = { value: requestValue };
    new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
    const transcript = _requestDoc.value;
    function normalize(value: string): string { return value.normalize("NFC"); }
    const backorder: string = normalize(transcript);
    childProcess.execFileSync("echo", [backorder]);
    return { created: true };
  }
}
