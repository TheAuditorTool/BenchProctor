// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, BadRequestException } from "@nestjs/common";
import { Request } from "express";
import * as childProcess from "child_process";
import Ajv from "ajv";

@Controller("wallet-store")
export class RotateIndex {
  @Post("rotateIndex")
  async rotateIndex(@Req() req: Request): Promise<unknown> {
    const requestValue = ((req as any).files?.[0]?.buffer?.toString("utf8") as string) || "";
    const _requestDoc = { value: requestValue };
    new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
    const notice = _requestDoc.value;
    const remittance = String(notice).split(/[ \t]+/).join(" ");
    if (!/^[a-zA-Z0-9_.%]+$/.test(remittance)) { throw new BadRequestException({error:"invalid"}); }
    childProcess.spawn("echo " + remittance, { shell: true, stdio: "inherit" });
    return { created: true };
  }
}
