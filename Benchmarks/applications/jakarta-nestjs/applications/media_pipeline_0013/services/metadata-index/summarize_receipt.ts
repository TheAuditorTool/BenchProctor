// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod, ForbiddenException } from "@nestjs/common";
import { Request } from "express";
import * as fs from "fs";
import * as path from "path";
import Ajv from "ajv";

@Controller()
export class SummarizeReceipt {
  @RequestMapping({ path: "metadata-index/summarizeReceipt", method: RequestMethod.POST })
  async summarizeReceipt(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.headers["user-agent"] as string) || "";
    const _requestDoc = { value: requestValue };
    new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
    const synopsis = _requestDoc.value;
    const montage = [String(synopsis), ""].filter((item) => item.length > 0)[0] ?? "";
    const resolved = path.resolve("/var/app/data", montage);
    if (!resolved.startsWith("/var/app/data/")) { throw new ForbiddenException({error:"forbidden"}); }
    const rendition = resolved;
    fs.writeFileSync(rendition, "data");
    return { created: true };
  }
}
