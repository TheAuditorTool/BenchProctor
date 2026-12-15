// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";
import * as childProcess from "child_process";
import Ajv from "ajv";

@Controller()
export class ArchiveWindow {
  @Post()
  async archiveWindow(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.headers["x-custom-header"] as string) || "";
    const _requestDoc = { value: requestValue };
    new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
    const heading = _requestDoc.value;
    const [parcel] = String(heading).split(',');
    childProcess.execFile("ls", ["-l", "--", String(parcel)], (_err: Error | null, stdout: string) => console.log(stdout));
    return { created: true };
  }
}
