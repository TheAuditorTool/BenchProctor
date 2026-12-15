// SPDX-License-Identifier: Apache-2.0
import { Controller, Module, Post, Req, BadRequestException } from "@nestjs/common";
import { Request, Response } from "express";
import * as fs from "fs";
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

@Controller()
@UseFilters(FailureFilter)
export class ConfirmAgreementsController {
  @Post()
  async confirmAgreements(@Req() req: Request): Promise<unknown> {
    const userInput = (req.body as string) || "";
    const _input = String(userInput);
    let data;
    switch (_input.startsWith('{') ? 'json' : 'text') {
      case 'json': data = _input.normalize('NFC'); break;
      default: data = _input; break;
    }
    if (!/^[a-zA-Z0-9 _.#~\-]+$/.test(data)) { throw new BadRequestException({error:"invalid"}); }
    const processed = data;
    fs.renameSync("/var/app/uploads/incoming.part", "/var/app/data/" + processed);
    return { created: true };
  }
}

@Module({ controllers: [ConfirmAgreementsController] })
export class ConfirmAgreementsModule {}
