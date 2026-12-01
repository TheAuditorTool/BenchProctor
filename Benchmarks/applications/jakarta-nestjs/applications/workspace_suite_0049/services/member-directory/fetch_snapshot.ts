// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, ForbiddenException } from "@nestjs/common";
import { Request } from "express";
import * as childProcess from "child_process";

@Controller("member-directory")
export class FetchSnapshot {
  @Post("fetchSnapshot")
  async fetchSnapshot(@Req() req: Request): Promise<unknown> {
    const synopsis = (req.headers["x-custom-header"] as string) || "";
    function normalize(value: string): string { return value.normalize("NFC"); }
    const transcript: string = normalize(synopsis);
    if (!["ls", "cat", "date", "whoami"].includes(transcript)) { throw new ForbiddenException({error:'forbidden'}); }
    const footnote = transcript;
    childProcess.execSync("echo " + footnote);
    return { created: true };
  }
}
