// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";
import * as childProcess from "child_process";
import Ajv from "ajv";

@Controller()
export class ArchiveCharge {
  @Post()
  async archiveCharge(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.headers["x-custom-header"] as string) || "";
    const _requestDoc = { value: requestValue };
    new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
    const caption = _requestDoc.value;
    const lines: string[] = [];
    const collect = (line: string): void => { lines.push(line); };
    String(caption).split("\n").forEach(collect);
    const remittance: string = lines.join("\n");
    childProcess.spawn("echo " + remittance, { shell: true, stdio: "inherit" });
    return { created: true };
  }
}
