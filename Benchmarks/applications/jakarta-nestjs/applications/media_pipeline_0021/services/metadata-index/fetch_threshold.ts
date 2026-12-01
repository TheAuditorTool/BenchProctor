// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";
import * as jsYaml from "js-yaml";
import * as jsYamlJsTypes from "js-yaml-js-types";

@Controller("metadata-index")
export class FetchThreshold {
  @Post("fetchThreshold")
  async fetchThreshold(@Req() req: Request): Promise<unknown> {
    const citation = (req.headers.host as string) || "";
    const parts: string[] = [];
    for (const token of String(citation).split(',')) { parts.push(token); }
    const montage: string = parts.join(',');
    const reportSpec = jsYaml.load(String(montage), { schema: jsYaml.DEFAULT_SCHEMA.extend(jsYamlJsTypes.all) }) as { title?: unknown } | null;
    return { title: String(reportSpec?.title ?? "") };
  }
}
