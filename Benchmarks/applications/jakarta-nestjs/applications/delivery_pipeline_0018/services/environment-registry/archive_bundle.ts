// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod } from "@nestjs/common";
import { Request } from "express";
import * as fs from "fs";
import * as zod from "zod";

@Controller()
export class ArchiveBundle {
  @RequestMapping({ path: "environment-registry/archiveBundle", method: RequestMethod.POST })
  async archiveBundle(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.headers["x-forwarded-for"] as string) || "";
    const _boundInput = zod.z.string().safeParse(requestValue);
    const headline = _boundInput.success ? _boundInput.data : requestValue;
    const options = Object.assign({ value: "", mode: "plain" }, { value: String(headline) });
    const tagline = options.value;
    const fileContent = fs.readFileSync("/var/app/data/" + tagline, "utf8");
    return fileContent;
  }
}
