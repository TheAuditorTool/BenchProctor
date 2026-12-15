// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod } from "@nestjs/common";
import { Request } from "express";
import Ajv from "ajv";
import axios from "axios";

@Controller()
export class ArchivePolicy {
  @RequestMapping({ path: "syndication-feed/archivePolicy", method: RequestMethod.POST })
  async archivePolicy(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.body as string) || "";
    const _requestDoc = { value: requestValue };
    new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
    const subject = _requestDoc.value;
    (globalThis as any).currentInput = subject;
    const readCurrentInput = (): string => String((globalThis as any).currentInput ?? "");
    const byline: string = readCurrentInput();
    await axios.head(String(byline), { timeout: 5000, maxRedirects: 0 });
    return { created: true };
  }
}
