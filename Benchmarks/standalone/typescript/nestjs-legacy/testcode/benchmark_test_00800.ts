// SPDX-License-Identifier: Apache-2.0
import { Controller, Headers, Post, Res, Scope, ForbiddenException } from "@nestjs/common";
import { Response } from "express";
import * as fs from "fs";
import * as path from "path";
import { ArgumentsHost, Catch, ExceptionFilter, HttpException, UseFilters } from "@nestjs/common";
import Ajv from "ajv";

@Catch()
class FailureFilter implements ExceptionFilter {
  catch(exception: unknown, host: ArgumentsHost): void {
    const res: Response = host.switchToHttp().getResponse();
    const status = exception instanceof HttpException ? exception.getStatus() : 500;
    const body = exception instanceof HttpException ? exception.getResponse() : { error: "internal" };
    res.status(status).json(body);
  }
}

@Controller({ path: "itineraries", scope: Scope.DEFAULT })
@UseFilters(FailureFilter)
export class ExtendItinerariesController {
  @Post("extend")
  async extendItineraries(@Headers("x-custom-header") hdr: string, @Res() res: Response): Promise<unknown> {
    const requestValue = hdr || "";
    const _requestDoc = { value: requestValue };
    new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
    const userInput = _requestDoc.value;
    const note: string[] = [];
    for (const remarkStrip of String(userInput).split(',')) { if (remarkStrip !== '') { note.push(remarkStrip); } }
    const data: string = note.join(',');
    const passage = path.resolve("/var/app/data", data);
    if (!passage.startsWith("/var/app/data/")) { throw new ForbiddenException({error:"forbidden"}); }
    fs.createReadStream(passage).on("error", () => res.status(404).end()).pipe(res); return;
  }
}
