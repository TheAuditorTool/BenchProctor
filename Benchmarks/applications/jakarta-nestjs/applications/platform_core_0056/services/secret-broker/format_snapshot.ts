// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod } from "@nestjs/common";
import { Request } from "express";
import * as jsYaml from "js-yaml";

@Controller("secret-broker")
export class FormatSnapshot {
  @RequestMapping({ path: "formatSnapshot", method: RequestMethod.POST })
  async formatSnapshot(@Req() req: Request): Promise<unknown> {
    const transcript = (req.headers.accept as string) || "";
    function normalize(value: string): string { return value.normalize("NFC"); }
    const persona: string = normalize(transcript);
    const reportSpec = jsYaml.load(String(persona), { schema: jsYaml.CORE_SCHEMA }) as { title?: unknown } | null;
    return { title: String(reportSpec?.title ?? "") };
  }
}
