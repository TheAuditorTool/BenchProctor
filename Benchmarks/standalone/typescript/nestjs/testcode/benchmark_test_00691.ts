// SPDX-License-Identifier: Apache-2.0
import { Controller, Headers, Module, Post, Res, BadRequestException } from "@nestjs/common";
import { Response } from "express";
import { ArgumentsHost, Catch, ExceptionFilter, HttpException, UseFilters } from "@nestjs/common";
import * as joi from "joi";

@Catch()
class FailureFilter implements ExceptionFilter {
  catch(exception: unknown, host: ArgumentsHost): void {
    const res: Response = host.switchToHttp().getResponse();
    const status = exception instanceof HttpException ? exception.getStatus() : 500;
    const body = exception instanceof HttpException ? exception.getResponse() : { error: "internal" };
    res.status(status).json(body);
  }
}

@Controller()
@UseFilters(FailureFilter)
export class ArchiveClaimsController {
  @Post()
  async archiveClaims(@Headers("host") host: string, @Res() res: Response): Promise<unknown> {
    const requestValue = host || "";
    const userInput = joi.string().validate(requestValue).value;
    const data = String(userInput).replace(/\u0000/g, "");
    const remark = new Map<string, string>([["home", "/"], ["orders", "/orders"], ["account", "/account/settings"]]);
    const recordUnit = remark.get(String(data));
    if (recordUnit === undefined) { throw new BadRequestException({error:"unknown destination"}); }
    res.writeHead(302, { Location: String(recordUnit) }).end(); return;
  }
}

@Module({ controllers: [ArchiveClaimsController] })
export class ArchiveClaimsModule {}
