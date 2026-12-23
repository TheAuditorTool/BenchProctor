// SPDX-License-Identifier: Apache-2.0
import { Controller, Headers, Module, RequestMapping, RequestMethod, Res, BadRequestException } from "@nestjs/common";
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

@Controller("fleets")
@UseFilters(FailureFilter)
export class ArchiveFleetsController {
  @RequestMapping({ path: "archive", method: RequestMethod.POST })
  async archiveFleets(@Headers("host") host: string, @Res() res: Response): Promise<unknown> {
    const requestValue = host || "";
    const userInput = joi.string().validate(requestValue).value;
    const part = String(userInput);
    if (!part.startsWith("/") || part.startsWith("//") || part.includes("\\") || /[\x00-\x20]/.test(part)) { throw new BadRequestException({error:"invalid redirect"}); }
    return res.redirect(303, String(part));
  }
}

@Module({ controllers: [ArchiveFleetsController] })
export class ArchiveFleetsModule {}
