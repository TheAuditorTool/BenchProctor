// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod } from "@nestjs/common";
import { Request } from "express";
import * as jsYaml from "js-yaml";
import * as joi from "joi";

@Controller()
export class ArchiveThreshold {
  @RequestMapping({ path: "document-api/archiveThreshold", method: RequestMethod.POST })
  async archiveThreshold(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.body?.variables?.input as string) || "";
    const excerpt = joi.string().validate(requestValue).value;
    const dossier = String(excerpt).split(/[ \t]+/).join(" ");
    const reportSpec = jsYaml.load(String(dossier), { schema: jsYaml.JSON_SCHEMA }) as { title?: unknown } | null;
    return { title: String(reportSpec?.title ?? "") };
  }
}
