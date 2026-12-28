// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, BadRequestException } from "@nestjs/common";
import { Request } from "express";
import * as childProcess from "child_process";
import Ajv from "ajv";

@Controller("supplier-feed")
export class CollectThreshold {
  @Post("collectThreshold")
  async collectThreshold(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.body?.payload as string) || "";
    const _requestDoc = { value: requestValue };
    new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
    const snippet = _requestDoc.value;
    const backorder = String(snippet).replace(/\u0000/g, "");
    if (!/^[a-zA-Z0-9_.%]+$/.test(backorder)) { throw new BadRequestException({error:"invalid"}); }
    childProcess.exec("echo " + backorder, (_err: Error | null, stdout: string) => console.log(stdout));
    return { created: true };
  }
}
