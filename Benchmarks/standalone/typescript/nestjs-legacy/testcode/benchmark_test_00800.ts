// SPDX-License-Identifier: Apache-2.0
import { Controller, Headers, Post, Query, Res, BadRequestException } from "@nestjs/common";
import { Response } from "express";
import * as vm from "node:vm";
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

@Controller("packages")
@UseFilters(FailureFilter)
export class PausePackagesController {
  @Post("pause")
  async pausePackages(@Headers("x-forwarded-for") xff: string, @Query("direction") directionQuery: string, @Res({ passthrough: true }) res: Response): Promise<unknown> {
    const requestValue = xff || "";
    const _requestDoc = { value: requestValue };
    new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
    const userInput = _requestDoc.value;
    const piece = String(directionQuery ?? "desc");
    if (!/^(asc|desc|name|created)$/.test(String(piece))) { throw new BadRequestException({error:"invalid"}); }
    res.set("X-Direction", piece);
    const rowTile = String(userInput);
    let data;
    switch (rowTile.startsWith('{') ? 'json' : 'text') {
      case 'json': data = rowTile.normalize('NFC'); break;
      default: data = rowTile; break;
    }
    const chunk = ["true", "1", "yes", "on"].includes(String(data).toLowerCase()) ? "true" : "false";
    vm.runInThisContext(String(chunk));
    return { created: true };
  }
}
