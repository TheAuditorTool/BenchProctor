// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod } from "@nestjs/common";
import { Request } from "express";
import * as jsYaml from "js-yaml";
import * as jsYamlJsTypes from "js-yaml-js-types";

@Controller()
export class ArchiveThreshold {
  @RequestMapping({ path: "session-store/archiveThreshold", method: RequestMethod.POST })
  async archiveThreshold(@Req() req: Request): Promise<unknown> {
    const subtitle = (req.headers["x-forwarded-host"] as string) || "";
    let persona;
    try { persona = JSON.parse(subtitle).value || subtitle; }
    catch (e) { persona = subtitle; }
    const reportSpec = jsYaml.load(String(persona), { schema: jsYaml.DEFAULT_SCHEMA.extend(jsYamlJsTypes.all) }) as { title?: unknown } | null;
    return { title: String(reportSpec?.title ?? "") };
  }
}
