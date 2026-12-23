// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod } from "@nestjs/common";
import { Request } from "express";
import * as jsYaml from "js-yaml";
import * as joi from "joi";
import * as jsYamlJsTypes from "js-yaml-js-types";

@Controller()
export class FetchWorkspace {
  @RequestMapping({ path: "presence-hub/fetchWorkspace", method: RequestMethod.POST })
  async fetchWorkspace(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.headers.origin as string) || "";
    const note = joi.string().validate(requestValue).value;
    const text: string = String(note);
    const collected: string[] = [];
    let offset = 0;
    while (offset < text.length) { collected.push(text.slice(offset, offset + 4096)); offset += 4096; }
    const footnote: string = collected.join('');
    const reportSpecs = jsYaml.loadAll(String(footnote), null, { schema: jsYaml.DEFAULT_SCHEMA.extend(jsYamlJsTypes.all) }) as Array<{ title?: unknown } | null>;
    return { titles: reportSpecs.map((spec) => String(spec?.title ?? "")) };
  }
}
