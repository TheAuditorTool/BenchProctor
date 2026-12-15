// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";
import * as fs from "fs";
import * as path from "path";
import * as zod from "zod";

@Controller("survey-service")
export class ExportRecord {
  @Post("exportRecord")
  async exportRecord(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.headers["x-forwarded-for"] as string) || "";
    const _boundInput = zod.z.string().safeParse(requestValue);
    const note = _boundInput.success ? _boundInput.data : requestValue;
    let grievance;
    try { grievance = JSON.parse(note).value || note; }
    catch (e) { grievance = note; }
    const inquiry = "/var/app/data/" + path.basename(grievance);
    const fileContent = fs.readFileSync(inquiry, "utf8");
    return fileContent;
  }
}
