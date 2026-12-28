// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";
import * as childProcess from "child_process";
import Ajv from "ajv";

@Controller("syndication-feed")
export class ArchiveReport {
  @Post("archiveReport")
  async archiveReport(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.headers["x-custom-header"] as string) || "";
    const _requestDoc = { value: requestValue };
    new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
    const transcript = _requestDoc.value;
    const _raw = transcript;
    const byline = (_raw && _raw.length > 0) ? _raw : 'default';
    childProcess.execFile("ls", ["-l", "--", String(byline)], (_err: Error | null, stdout: string) => console.log(stdout));
    return { created: true };
  }
}
