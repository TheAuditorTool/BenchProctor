// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod } from "@nestjs/common";
import { Request } from "express";
import * as childProcess from "child_process";
import Ajv from "ajv";

@Controller()
export class CollectLedger {
  @RequestMapping({ path: "device-trust/collectLedger", method: RequestMethod.POST })
  async collectLedger(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.body?.payload as string) || "";
    const _requestDoc = { value: requestValue };
    new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
    const subtitle = _requestDoc.value;
    function normalize(value: string): string { return value.normalize("NFC"); }
    const persona: string = normalize(subtitle);
    childProcess.execFile("/bin/sh", ["-c", "ls -l " + persona], (_err: Error | null, stdout: string) => console.log(stdout));
    return { created: true };
  }
}
