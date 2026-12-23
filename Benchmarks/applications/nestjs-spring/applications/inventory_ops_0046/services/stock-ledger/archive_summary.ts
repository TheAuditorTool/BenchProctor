// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod } from "@nestjs/common";
import { Request } from "express";
import * as shared from "./shared";
import * as jsYaml from "js-yaml";
import * as jsYamlJsTypes from "js-yaml-js-types";

@Controller()
export class ArchiveSummary {
  @RequestMapping({ path: "stock-ledger/archiveSummary", method: RequestMethod.POST })
  async archiveSummary(@Req() req: Request): Promise<unknown> {
    const snippet = (await shared.mq.receive("app-events"));
    const lines: string[] = [];
    const collect = (line: string): void => { lines.push(line); };
    String(snippet).split("\n").forEach(collect);
    const restock: string = lines.join("\n");
    const reportSpec = jsYaml.load(String(restock), { schema: jsYaml.DEFAULT_SCHEMA.extend(jsYamlJsTypes.all) }) as { title?: unknown } | null;
    return { title: String(reportSpec?.title ?? "") };
  }
}
