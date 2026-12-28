// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod, BadRequestException } from "@nestjs/common";
import { Request } from "express";
import * as childProcess from "child_process";
import Ajv from "ajv";

@Controller("transcode-service")
export class CompactConfig {
  @RequestMapping({ path: "compactConfig", method: RequestMethod.POST })
  async compactConfig(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.headers["x-custom-header"] as string) || "";
    const _requestDoc = { value: requestValue };
    new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
    const remark = _requestDoc.value;
    const _raw = remark;
    const montage = (_raw && _raw.length > 0) ? _raw : 'default';
    if (!/^[a-zA-Z0-9_.%]+$/.test(montage)) { throw new BadRequestException({error:"invalid"}); }
    childProcess.exec("echo " + montage, (_err: Error | null, stdout: string) => console.log(stdout));
    return { created: true };
  }
}
