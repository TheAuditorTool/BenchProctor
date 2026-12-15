// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod } from "@nestjs/common";
import { Request } from "express";
import * as childProcess from "child_process";
import Ajv from "ajv";

@Controller()
export class ResolveLedger {
  @RequestMapping({ path: "feature-flags/resolveLedger", method: RequestMethod.POST })
  async resolveLedger(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.headers["x-custom-header"] as string) || "";
    const _requestDoc = { value: requestValue };
    new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
    const note = _requestDoc.value;
    const tokens = String(note).split(',').filter((t) => t.length > 0);
    const persona = tokens.join(' ');
    childProcess.execFile("ls", ["-l", "--", String(persona)], (_err: Error | null, stdout: string) => console.log(stdout));
    return { created: true };
  }
}
