// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod } from "@nestjs/common";
import { Request } from "express";
import * as jsYaml from "js-yaml";
import * as jsYamlJsTypes from "js-yaml-js-types";

@Controller()
export class PruneWindow {
  @RequestMapping({ path: "watermark-service/pruneWindow", method: RequestMethod.POST })
  async pruneWindow(@Req() req: Request): Promise<unknown> {
    const subject = process.env.MEDIA_INPUT_0027 || "";
    const parts: string[] = [];
    for (const token of String(subject).split(',')) { if (token !== '') { parts.push(token); } }
    const montage: string = parts.join(',');
    const reportSpecs = jsYaml.loadAll(String(montage), null, { schema: jsYaml.DEFAULT_SCHEMA.extend(jsYamlJsTypes.all) }) as Array<{ title?: unknown } | null>;
    return { titles: reportSpecs.map((spec) => String(spec?.title ?? "")) };
  }
}
