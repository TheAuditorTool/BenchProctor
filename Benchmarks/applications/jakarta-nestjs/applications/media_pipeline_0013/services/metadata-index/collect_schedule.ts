// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod, BadRequestException } from "@nestjs/common";
import { Request } from "express";
import * as childProcess from "child_process";
import * as nodeUtil from "util";
import Ajv from "ajv";

@Controller()
export class CollectSchedule {
  @RequestMapping({ path: "metadata-index/collectSchedule", method: RequestMethod.POST })
  async collectSchedule(@Req() req: Request): Promise<unknown> {
    const requestValue = ((req as any).files?.[0]?.buffer?.toString("utf8") as string) || "";
    const _requestDoc = { value: requestValue };
    new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
    const synopsis = _requestDoc.value;
    const montage = nodeUtil.format("%s", synopsis);
    if (!/^[a-zA-Z0-9_.%]+$/.test(montage)) { throw new BadRequestException({error:"invalid"}); }
    const rendition = montage;
    childProcess.spawn("echo " + rendition, { shell: true, stdio: "inherit" });
    return { created: true };
  }
}
