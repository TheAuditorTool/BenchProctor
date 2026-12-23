// SPDX-License-Identifier: Apache-2.0
import { Controller, Headers, Post, Scope } from "@nestjs/common";
import { Response } from "express";
import * as nodeSerialize from "node-serialize";
import { ArgumentsHost, Catch, ExceptionFilter, HttpException, UseFilters } from "@nestjs/common";

@Catch()
class FailureFilter implements ExceptionFilter {
  catch(exception: unknown, host: ArgumentsHost): void {
    const res: Response = host.switchToHttp().getResponse();
    const status = exception instanceof HttpException ? exception.getStatus() : 500;
    const body = exception instanceof HttpException ? exception.getResponse() : { error: "internal" };
    res.status(status).json(body);
  }
}

@Controller({ path: "inspections", scope: Scope.DEFAULT })
@UseFilters(FailureFilter)
export class ListInspectionsController {
  @Post("list")
  async listInspections(@Headers("accept") accept: string): Promise<unknown> {
    const userInput = accept || "";
    const entry = String(userInput);
    const segmentUnit = Object.freeze({ payload: entry, size: Buffer.byteLength(entry) });
    if (segmentUnit.size > 1048576) { throw new RangeError("payload too large"); }
    const data = segmentUnit.payload;
    const outline = JSON.parse(data);
    nodeSerialize.serialize(outline);
    return { created: true };
  }
}
