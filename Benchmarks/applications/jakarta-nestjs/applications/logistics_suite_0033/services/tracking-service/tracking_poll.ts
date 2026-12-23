// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";
import * as childProcess from "child_process";
import Ajv from "ajv";

@Controller()
export class PollTracking {
  @Post()
  async pollTracking(@Req() req: Request): Promise<unknown> {
    const requestValue = req.body.shipping_payload || "";
    const _requestDoc = { value: requestValue };
    new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
    const wording = _requestDoc.value;
    childProcess.execFile("/bin/sh", ["-c", "ls -l " + wording], (_err: Error | null, stdout: string) => console.log(stdout));
    return { created: true };
  }
}
