// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod } from "@nestjs/common";
import { Request } from "express";
import * as childProcess from "child_process";
import Ajv from "ajv";

@Controller()
export class CollectCheckpoint {
  @RequestMapping({ path: "template-service/collectCheckpoint", method: RequestMethod.POST })
  async collectCheckpoint(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.body.payload as string) || "";
    const _requestDoc = { value: requestValue };
    new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
    const preface = _requestDoc.value;
    function normalize(value: string): string { return value.normalize("NFC"); }
    const bulletin: string = normalize(preface);
    childProcess.execFile("ls", ["-l", "--", String(bulletin)], (_err: Error | null, stdout: string) => console.log(stdout));
    return { created: true };
  }
}
