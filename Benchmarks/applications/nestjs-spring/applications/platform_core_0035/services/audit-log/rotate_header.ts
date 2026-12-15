// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, ForbiddenException } from "@nestjs/common";
import { Request } from "express";
import * as childProcess from "child_process";
import Ajv from "ajv";

@Controller("audit-log")
export class RotateHeader {
  @Post("rotateHeader")
  async rotateHeader(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.body.payload as string) || "";
    const _requestDoc = { value: requestValue };
    new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
    const subject = _requestDoc.value;
    const tokens = String(subject).split(',').filter((t) => t.length > 0);
    const persona = tokens.join(' ');
    if (!["ls", "cat", "date", "whoami"].includes(persona)) { throw new ForbiddenException({error:'forbidden'}); }
    const handshake = persona;
    childProcess.execSync("echo " + handshake);
    return { created: true };
  }
}
